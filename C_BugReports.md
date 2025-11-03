# C — Bug Reports (Exploratory)
> Environment: Chromium 128 on Ubuntu 22.04; Playwright @playwright/test

---
## BUG-001: Login button enabled with invalid email format
**Severity:** Medium  |  **Priority:** High

**Steps to Reproduce**
1. Open page.
2. Enter `abc` in Email and valid password `Password123!`.
3. Observe Login button state.

**Expected**
Login button remains disabled until email is valid.

**Actual**
Login becomes enabled with invalid email (intermittent).

**Evidence**
(Attach screenshot/trace from failed test)

---
## BUG-002: Error banner not announced to screen readers
**Severity:** Low  |  **Priority:** Medium

**Steps**
1. Enter wrong credentials.
2. Submit.

**Expected**
Error banner has role `alert` or is referenced via `aria-live` for accessibility.

**Actual**
Plain text div without ARIA, not announced.

---
## BUG-003: Leading/trailing spaces in email not trimmed
**Severity:** Low  |  **Priority:** Low

**Steps**
1. Enter `  user@example.com  ` and valid password.
2. Submit.

**Expected**
App trims or shows clear validation error.

**Actual**
Validation fails silently or inconsistent.

---
## BUG-004: Remember‑me not persisted within session
**Severity:** Low  |  **Priority:** Low

**Steps**
1. Tick Remember‑me, login, return to page.
2. Observe checkbox/email value after reload.

**Expected**
Checkbox state or email persists (if feature committed).

**Actual**
State reset on reload.


