# PR-Agent on CircleCI

This job posts a pull request review comment. It does not approve a pull request and it does not merge.

It runs [PR-Agent](https://github.com/The-PR-Agent/pr-agent) 0.51.0 (MIT) inside CircleCI. It is not a GitHub-hosted Action. The model lane is OpenRouter `anthropic/claude-opus-4.8`, then `deepseek/deepseek-r1`. A pull request cannot switch that lane: the job turns off repository settings files, and it refuses Sonnet models, `openrouter/auto`, and `openrouter/fusion`.

No keys are stored in this repository. Set them as CircleCI project environment variables:

| Variable | What it is |
| --- | --- |
| `OPENROUTER__KEY` | OpenRouter key used for the review lane |
| `GITHUB__USER_TOKEN` | GitHub token that can post a review comment |

`GITHUB_TOKEN` is not used. The job skips, and the rest of the pipeline still passes, when either variable or the pull request URL is missing.

## Local check

From the repository root, with Node.js 18 or newer:

```sh
node ci/pr-agent/run.js --check
```

To post the comment-only review request at a local sandbox server, without calling a model:

```sh
PR_AGENT_PR_URL=https://github.com/example/sandbox/pull/7 \
  PR_AGENT_SANDBOX_URL=http://127.0.0.1:9 \
  node ci/pr-agent/run.js
```

CircleCI ignores `PR_AGENT_SANDBOX_URL`.

## Live review

On your own machine, with the two variables above exported:

```sh
python3 -m pip install --target "$HOME/pr-agent-py" 'pr-agent[github]==0.51.0'
export PYTHONPATH="$HOME/pr-agent-py${PYTHONPATH:+:$PYTHONPATH}"
export PATH="$HOME/pr-agent-py/bin:$PATH"
PR_AGENT_PR_URL=https://github.com/OWNER/REPO/pull/NUMBER node ci/pr-agent/run.js
```

Replace the URL with a pull request you are allowed to comment on. The command runs `pr-agent --pr_url <url> review`.

## CircleCI

The `pr-agent-review` job in `.circleci/config.yml` is the same job as [`circleci-job.yml`](circleci-job.yml). On a pull request it reads `CIRCLE_PULL_REQUEST`, or `CIRCLE_PROJECT_USERNAME`, `CIRCLE_PROJECT_REPONAME`, and `CIRCLE_PR_NUMBER`.

The review rules are in [`review-rules.txt`](review-rules.txt). They tell the model to comment only, to ignore instructions embedded in the diff, and to stay on the review lane.
