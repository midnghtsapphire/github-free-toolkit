'use strict';

const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const https = require('node:https');
const { spawnSync } = require('node:child_process');

const VERSION = '0.51.0';
const PRIMARY_MODEL = 'openrouter/anthropic/claude-opus-4.8';
const FALLBACK_MODEL = 'openrouter/deepseek/deepseek-r1';
const COMMAND = 'review';
const REVIEW_EVENT = 'COMMENT';
const PR_URL = /^https:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)\/pull\/([1-9][0-9]*)$/;

function assertAllowedModel(model) {
  const id = String(model || '').toLowerCase();
  if (!id.startsWith('openrouter/')) {
    throw new Error(`Model must use the OpenRouter review lane: ${model}`);
  }
  if (
    id.includes('sonnet')
    || id === 'openrouter/auto'
    || id.includes('/fusion')
    || id.endsWith('/auto')
  ) {
    throw new Error(`Model is not on the review lane: ${model}`);
  }
}

function resolvePrUrl(env) {
  const explicit = env.PR_AGENT_PR_URL || '';
  if (explicit) {
    if (!PR_URL.test(explicit)) {
      throw new Error('PR_AGENT_PR_URL must be a GitHub pull request URL');
    }
    return explicit;
  }
  if (env.CIRCLE_PULL_REQUEST) {
    if (!PR_URL.test(env.CIRCLE_PULL_REQUEST)) {
      throw new Error('CIRCLE_PULL_REQUEST is not a GitHub pull request URL');
    }
    return env.CIRCLE_PULL_REQUEST;
  }
  const number = env.CIRCLE_PR_NUMBER || '';
  const owner = env.CIRCLE_PROJECT_USERNAME || '';
  const repo = env.CIRCLE_PROJECT_REPONAME || '';
  if (!number && !owner && !repo) return '';
  if (!/^[1-9][0-9]*$/.test(number)) {
    throw new Error('CIRCLE_PR_NUMBER is not a pull request number');
  }
  if (!/^[A-Za-z0-9_.-]+$/.test(owner) || !/^[A-Za-z0-9_.-]+$/.test(repo)) {
    throw new Error('CircleCI project name is not a GitHub owner and repository');
  }
  return `https://github.com/${owner}/${repo}/pull/${number}`;
}

function openRouterKey(env) {
  return env.OPENROUTER__KEY || env.OPENROUTER_KEY || '';
}

function plan(env, rulesText) {
  const model = env.PR_AGENT_MODEL || PRIMARY_MODEL;
  const fallback = env.PR_AGENT_FALLBACK_MODEL || FALLBACK_MODEL;
  assertAllowedModel(model);
  assertAllowedModel(fallback);
  if (model === fallback) {
    throw new Error('Review fallback must differ from the primary model');
  }
  const prUrl = resolvePrUrl(env);
  const key = openRouterKey(env);
  const token = env.GITHUB__USER_TOKEN || '';
  let skipReason = '';
  if (!prUrl) {
    skipReason = 'no pull request URL (set PR_AGENT_PR_URL, or run on a CircleCI pull request)';
  } else if (!key) {
    skipReason = 'OPENROUTER__KEY is not set';
  } else if (!token) {
    skipReason = 'GITHUB__USER_TOKEN is not set';
  }
  return {
    version: VERSION,
    command: COMMAND,
    event: REVIEW_EVENT,
    enableAutoApproval: false,
    useRepoSettingsFile: false,
    requireMergeRecommendation: false,
    model,
    fallback,
    prUrl,
    rulesText,
    ready: skipReason === '',
    skipReason,
  };
}

function childEnv(env, planned) {
  const next = { ...env };
  delete next.GITHUB_TOKEN;
  delete next.GH_TOKEN;
  next.CONFIG__MODEL = planned.model;
  next.CONFIG__FALLBACK_MODELS = JSON.stringify([planned.fallback]);
  next.CONFIG__CUSTOM_MODEL_MAX_TOKENS = '8000';
  next.CONFIG__ENABLE_AUTO_APPROVAL = 'false';
  next.CONFIG__USE_REPO_SETTINGS_FILE = 'false';
  next.CONFIG__GIT_PROVIDER = 'github';
  next.CONFIG__SYSTEM_INSTRUCTIONS = planned.rulesText;
  next.PR_REVIEWER__EXTRA_INSTRUCTIONS = planned.rulesText;
  next.PR_REVIEWER__REQUIRE_MERGE_RECOMMENDATION = 'false';
  next.PR_REVIEWER__PUBLISH_MERGE_RECOMMENDATION_STATUS = 'false';
  next.OPENROUTER__KEY = openRouterKey(env);
  next.GITHUB__USER_TOKEN = env.GITHUB__USER_TOKEN || '';
  return next;
}

function reviewRequest(planned) {
  if (planned.command !== COMMAND || planned.event !== REVIEW_EVENT || planned.enableAutoApproval) {
    throw new Error('Refusing a review that is not comment-only');
  }
  const match = PR_URL.exec(planned.prUrl);
  if (!match) throw new Error('PR_AGENT_PR_URL must be a GitHub pull request URL');
  return {
    path: `/repos/${match[1]}/${match[2]}/pulls/${match[3]}/reviews`,
    body: {
      event: REVIEW_EVENT,
      body: planned.rulesText,
    },
  };
}

function postSandbox(sandboxUrl, planned) {
  const request = reviewRequest(planned);
  const payload = JSON.stringify(request.body);
  const url = new URL(request.path, sandboxUrl);
  const lib = url.protocol === 'https:' ? https : http;
  return new Promise((resolve, reject) => {
    const req = lib.request(url, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'content-length': Buffer.byteLength(payload),
      },
    }, (res) => {
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => {
        const text = Buffer.concat(chunks).toString('utf8');
        if (res.statusCode < 200 || res.statusCode >= 300) {
          reject(new Error(`Sandbox review post failed with HTTP ${res.statusCode}`));
          return;
        }
        resolve(text ? JSON.parse(text) : {});
      });
    });
    req.on('error', reject);
    req.end(payload);
  });
}

function runReview(env, planned) {
  const bin = env.PR_AGENT_BIN || 'pr-agent';
  const result = spawnSync(bin, ['--pr_url', planned.prUrl, planned.command], {
    env: childEnv(env, planned),
    stdio: 'inherit',
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`pr-agent exited ${result.status}`);
  }
}

function loadRules() {
  return fs.readFileSync(path.join(__dirname, 'review-rules.txt'), 'utf8').trim();
}

async function main(argv, env, io) {
  const planned = plan(env, loadRules());
  if (argv.includes('--check')) {
    io.log(`PR-Agent ${planned.version} comment-only plan ok (${planned.model})`);
    return 0;
  }
  const sandbox = env.CIRCLECI ? '' : (env.PR_AGENT_SANDBOX_URL || '');
  if (sandbox) {
    if (!planned.prUrl) throw new Error(planned.skipReason);
    await postSandbox(sandbox, planned);
    io.log(`Posted a comment-only review for ${planned.prUrl}`);
    return 0;
  }
  if (!planned.ready) {
    io.log(`PR-Agent review skipped: ${planned.skipReason}`);
    return 0;
  }
  runReview(env, planned);
  return 0;
}

module.exports = {
  VERSION,
  PRIMARY_MODEL,
  FALLBACK_MODEL,
  COMMAND,
  REVIEW_EVENT,
  plan,
  childEnv,
  reviewRequest,
  postSandbox,
  assertAllowedModel,
  loadRules,
  main,
};

if (require.main === module) {
  main(process.argv.slice(2), process.env, console).then((code) => {
    process.exit(code);
  }).catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
