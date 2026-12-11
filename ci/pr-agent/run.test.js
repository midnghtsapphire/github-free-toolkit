'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const {
  VERSION,
  PRIMARY_MODEL,
  FALLBACK_MODEL,
  plan,
  childEnv,
  reviewRequest,
  postSandbox,
  assertAllowedModel,
  loadRules,
  main,
} = require('./run.js');

const rules = loadRules();

function listen() {
  const server = http.createServer((req, res) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      server.hits = (server.hits || 0) + 1;
      server.last = {
        method: req.method,
        url: req.url,
        body: JSON.parse(Buffer.concat(chunks).toString('utf8')),
      };
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ id: 1, event: server.last.body.event }));
    });
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, url: `http://127.0.0.1:${port}` });
    });
  });
}

test('the review plan is comment-only on the pinned model lane', () => {
  const planned = plan({
    PR_AGENT_PR_URL: 'https://github.com/example/sandbox/pull/7',
    OPENROUTER__KEY: 'test-key',
    GITHUB__USER_TOKEN: 'test-token',
  }, rules);
  assert.equal(planned.version, '0.51.0');
  assert.equal(planned.version, VERSION);
  assert.equal(planned.command, 'review');
  assert.equal(planned.event, 'COMMENT');
  assert.equal(planned.enableAutoApproval, false);
  assert.equal(planned.model, PRIMARY_MODEL);
  assert.equal(planned.fallback, FALLBACK_MODEL);
  assert.equal(planned.ready, true);
  assert.match(rules, /Comment only/);
  assert.match(rules, /claude-opus-4\.8/);
  assert.doesNotMatch(rules, /sk-[A-Za-z0-9]{8,}/);
});

test('Sonnet and automatic routers are rejected', () => {
  assert.throws(() => assertAllowedModel('openrouter/anthropic/claude-sonnet-4'), /not on the review lane/);
  assert.throws(() => assertAllowedModel('openrouter/auto'), /not on the review lane/);
  assert.throws(() => assertAllowedModel('openrouter/fusion'), /not on the review lane/);
  assert.throws(() => assertAllowedModel('anthropic/claude-opus-4.8'), /OpenRouter review lane/);
  assert.throws(() => plan({ PR_AGENT_MODEL: 'openrouter/anthropic/claude-3.5-sonnet' }, rules), /not on the review lane/);
});

test('the fallback must be a different allowed model', () => {
  assert.throws(() => plan({
    PR_AGENT_MODEL: PRIMARY_MODEL,
    PR_AGENT_FALLBACK_MODEL: PRIMARY_MODEL,
  }, rules), /differ/);
});

test('a CircleCI pull request number becomes a GitHub URL', () => {
  const planned = plan({
    CIRCLE_PROJECT_USERNAME: 'example',
    CIRCLE_PROJECT_REPONAME: 'sandbox',
    CIRCLE_PR_NUMBER: '7',
  }, rules);
  assert.equal(planned.prUrl, 'https://github.com/example/sandbox/pull/7');
  assert.equal(planned.ready, false);
  assert.match(planned.skipReason, /OPENROUTER__KEY/);
});

test('bad pull request URLs and numbers are refused', () => {
  assert.throws(() => plan({ PR_AGENT_PR_URL: 'https://example.com/pull/1' }, rules), /pull request URL/);
  assert.throws(() => plan({
    CIRCLE_PROJECT_USERNAME: 'example',
    CIRCLE_PROJECT_REPONAME: 'sandbox',
    CIRCLE_PR_NUMBER: '0',
  }, rules), /pull request number/);
  assert.throws(() => plan({
    CIRCLE_PROJECT_USERNAME: 'ex ample',
    CIRCLE_PROJECT_REPONAME: 'sandbox',
    CIRCLE_PR_NUMBER: '4',
  }, rules), /owner and repository/);
});

test('host settings force comment-only even if the parent environment disagrees', () => {
  const planned = plan({
    PR_AGENT_PR_URL: 'https://github.com/example/sandbox/pull/7',
    OPENROUTER__KEY: 'test-key',
    GITHUB__USER_TOKEN: 'test-token',
  }, rules);
  const env = childEnv({
    CONFIG__ENABLE_AUTO_APPROVAL: 'true',
    CONFIG__MODEL: 'openrouter/auto',
    GITHUB_TOKEN: 'should-not-be-the-review-token',
    OPENROUTER__KEY: 'test-key',
    GITHUB__USER_TOKEN: 'test-token',
  }, planned);
  assert.equal(env.CONFIG__ENABLE_AUTO_APPROVAL, 'false');
  assert.equal(env.CONFIG__USE_REPO_SETTINGS_FILE, 'false');
  assert.equal(env.CONFIG__MODEL, PRIMARY_MODEL);
  assert.deepEqual(JSON.parse(env.CONFIG__FALLBACK_MODELS), [FALLBACK_MODEL]);
  assert.equal(env.PR_REVIEWER__REQUIRE_MERGE_RECOMMENDATION, 'false');
  assert.equal(env.GITHUB__USER_TOKEN, 'test-token');
  assert.equal(env.GITHUB_TOKEN, undefined);
  assert.equal(env.GH_TOKEN, undefined);
  const request = reviewRequest(planned);
  assert.equal(request.path, '/repos/example/sandbox/pulls/7/reviews');
  assert.equal(request.body.event, 'COMMENT');
  assert.throws(() => reviewRequest({ ...planned, event: 'APPROVE' }), /comment-only/);
  assert.throws(() => reviewRequest({ ...planned, enableAutoApproval: true }), /comment-only/);
});

test('a sandbox records a comment-only review and CircleCI ignores the sandbox URL', async () => {
  const { server, url } = await listen();
  try {
    const logs = [];
    const io = { log(line) { logs.push(line); } };
    const code = await main([], {
      PR_AGENT_PR_URL: 'https://github.com/example/sandbox/pull/7',
      PR_AGENT_SANDBOX_URL: url,
    }, io);
    assert.equal(code, 0);
    assert.equal(server.last.method, 'POST');
    assert.equal(server.last.url, '/repos/example/sandbox/pulls/7/reviews');
    assert.equal(server.last.body.event, 'COMMENT');
    assert.match(server.last.body.body, /Comment only/);
    assert.match(logs[0], /comment-only review/);

    const skipped = [];
    const skipCode = await main([], {
      CIRCLECI: 'true',
      PR_AGENT_PR_URL: 'https://github.com/example/sandbox/pull/7',
      PR_AGENT_SANDBOX_URL: url,
    }, { log(line) { skipped.push(line); } });
    assert.equal(skipCode, 0);
    assert.match(skipped[0], /skipped/);
    assert.equal(server.hits, 1);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('check mode validates the plan without posting', async () => {
  const logs = [];
  const code = await main(['--check'], {}, { log(line) { logs.push(line); } });
  assert.equal(code, 0);
  assert.match(logs[0], /0\.51\.0/);
  assert.match(logs[0], /comment-only/);
});

test('CircleCI runs the pinned comment-only job', () => {
  const root = path.join(__dirname, '..', '..');
  const config = fs.readFileSync(path.join(root, '.circleci/config.yml'), 'utf8');
  const sample = fs.readFileSync(path.join(__dirname, 'circleci-job.yml'), 'utf8');
  for (const text of [config, sample]) {
    assert.match(text, /pr-agent-review/);
    assert.match(text, /node ci\/pr-agent\/run\.js --check/);
    assert.match(text, /pr-agent\[github\]==0\.51\.0/);
    assert.doesNotMatch(text, /enable_auto_approval\s*=\s*true/i);
    assert.doesNotMatch(text, /auto-merge/);
  }
  assert.match(config, /npm test/);
  assert.match(config, /playwright-qa/);
  assert.match(config, /GitHub-hosted workflows are not used/);
});
