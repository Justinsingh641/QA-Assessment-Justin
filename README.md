# QA / Software Tester Assessment — Playwright
This repository contains automated Playwright tests and documents for the Practice Login Form.

## Getting Started
```bash
# Node 18+ recommended
npm init -y
npm i -D @playwright/test
npx playwright install

# run all
npx playwright test

# open HTML report
npx playwright show-report
```

## Files
- `A_TestPlan.md` — Test plan & detailed test cases
- `tests/login.spec.ts` — Automated tests
- `playwright.config.ts` — Config (screenshots/trace on failure)
- `C_BugReports.md` — Bug reports (manual exploratory findings)

## Notes
- Success criteria allow either redirect or visible success banner.
- Screenshots/trace saved on failure for easier debugging.
