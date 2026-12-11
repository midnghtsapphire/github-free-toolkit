# Playwright QA pack

Run a Chromium browser smoke test, an HTTP API check, and an axe accessibility scan. The included sample runs on loopback and needs no account or credentials.

Pinned to `@playwright/test` 1.66.0 and `@axe-core/playwright` 4.14.1.

## Local sample

From the toolkit repository root:

```sh
cd cli/playwright-qa
npm ci
npx playwright install chromium
npx playwright test
```

Use Node.js 22.12 or newer. On Linux, run `npx playwright install --with-deps chromium` if browser system libraries are missing. Set `QA_CHROMIUM_PATH` to an installed Chromium executable if the environment supplies its own compatible browser.

The sample starts at `http://127.0.0.1:4179`. Its API check verifies the response type and body, and its browser check verifies the visible heading.

## Check a site

Set `QA_BASE_URL` to the site origin and `QA_API_PATH` to a read-only endpoint that should return a successful status. Optionally set `QA_BROWSER_PATH` to a page path and `QA_HEADING` to an exact visible heading. Replace the example path with a real endpoint on your target.

```sh
QA_BASE_URL=https://example.com QA_BROWSER_PATH=/ \
  QA_API_PATH=/health QA_HEADING='Example Domain' npx playwright test
```

Use the same settings for any site you are authorized to test, including an oaudrey.com subdomain. The accessibility scan checks automatically detectable WCAG 2.0 and 2.1 A/AA violations on the selected page.

## CircleCI

The `playwright-qa` job in the repository's CircleCI workflow runs the loopback sample. After a failure, open the job's **Artifacts** tab and look under `playwright` for the trace and, for browser checks, a screenshot. To inspect a downloaded trace, run `npx playwright show-trace /path/to/trace.zip`. Use public or synthetic QA data when artifacts may be visible to other users.
