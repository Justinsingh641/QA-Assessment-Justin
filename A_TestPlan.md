# A — Test Plan: Practice Login Form (Playwright)
**Author:** Justin Singh  
**Date:** 2025-10-27

## 1. Objective
Validate that the login form at `https://testerbud.com/practice-login-form` meets functional requirements: field visibility, validation behavior, disabled/enabled Login button logic, error handling on invalid credentials, success handling on valid credentials, and Remember‑me checkbox toggling.

## 2. Scope
- **In scope:** UI validations, form field validation rules, enabled/disabled state of the Login button, error/success message behavior, simple navigation/redirect after a successful login (if implemented), Remember‑me persistence in the current session.
- **Out of scope:** Backend authentication correctness, API/security testing, accessibility audits beyond obvious label checks, cross‑browser visual diffs.

## 3. Test Environment
- **Automation:** Playwright (TypeScript) with @playwright/test
- **Browsers:** Chromium (CI default), WebKit, Firefox (smoke selection)
- **OS:** Any (CI: Ubuntu 22.04)
- **URLs:** Production practice page
- **Artifacts:** Trace & screenshot on failure, HTML report

## 4. Assumptions
- Valid credential(s) exist for the demo OR the page simulates success for a specific known pair (e.g. test@test.com / Password123!).
- Success is indicated by either a redirect (URL change) **or** a visible success banner/message (contains the word “success”).

## 5. Risks & Mitigations
- **Site changes** may break selectors → Use accessible role/selectors and data‑testids where available; keep locators resilient.
- **Flaky network** → Add reasonable timeouts; assert via `toBeVisible()` with `await expect(...)`.
- **Ambiguous success criteria** → Support both redirect and success banner checks.

## 6. Entry/Exit Criteria
- **Entry:** Target page is reachable.
- **Exit:** All planned tests executed with results recorded; major blockers reported.

## 7. Test Cases (summary)
TC01 Page loads with Email/Password fields visible and labeled  
TC02 Login button disabled until form valid  
TC03 Email format validation (invalid → error)  
TC04 Empty fields in login  
TC05 Password too short / long input boundaries  
TC06 Invalid credentials → error message shown, URL unchanged  
TC07 Valid credentials → success banner or redirect  
TC08 Remember‑me checkbox toggles and persists for session  
TC09 Very long input (e.g., 256+ chars) safely handled (no crash)  
TC10 Leading/trailing spaces in email are trimmed or rejected

## 8. Traceability
| Req | Test(s) |
|-----|---------|
| R1: Fields visible | TC01 |
| R2: Login disabled until valid | TC02, TC04, TC05 |
| R3: Email format rules | TC03, TC10 |
| R4: Invalid login shows error | TC06 |
| R5: Success path | TC07 |
| R6: Remember‑me toggles | TC08 |

## 9. Detailed Test Cases
### TC01 — Page loads and fields visible
**Steps:** Open page.  
**Expected:** Email and Password inputs and their labels are visible; Remember‑me exists; Login button present.

### TC02 — Login disabled until valid
**Steps:** Load page; type only Email, then only Password.  
**Expected:** Login stays disabled until both fields have valid values; becomes enabled only when both valid.

### TC03 — Email format validation
**Steps:** Enter `abc.  
**Expected:** Inline/email validation error shown; Login remains disabled.

### TC04 — Empty fields
**Steps:** Leave password and email fields blank and click sign in.  
**Expected:** Required error(s) shown; Login disabled.

### TC05 — Password boundaries
**Steps:** Enter too short (e.g., 3 chars), too long (e.g., 129 chars).  
**Expected:** Validation error or Login remains disabled; app does not crash.

### TC06 — Invalid credentials
**Steps:** Enter well‑formed email and wrong password; click Login.  
**Expected:** Error banner/message; URL remains the same; Login may remain enabled for retry.

### TC07 — Successful login
**Steps:** Enter valid credentials.  
**Expected:** Redirect (URL change) **or** success banner containing “success”.

### TC08 — Remember‑me
**Steps:** Toggle Remember‑me on; login; return to page in same session.  
**Expected:** Email remembered or checkbox state retained depending on implementation.

### TC09 — Long input
**Steps:** Paste 256+ chars into email and password fields.  
**Expected:** Graceful handling; no UI break; errors shown if invalid; Login disabled if invalid.

### TC10 — Trimming email
**Steps:** Enter `"  user@example.com  "`.  
**Expected:** Either trimmed to valid and accepted or explicitly rejected with clear message.
