---
name: Portfolio browser tests
description: Browser test runtime constraint for the portfolio artifact
---

Portfolio browser tests should launch the system Chromium binary rather than relying on Playwright's downloaded browser bundle.

**Why:** The workspace provides Chromium at `/repl/tools/bin/chromium`, but the Playwright browser cache is not populated. Relying on the default launcher makes the validation workflow fail before the test starts.

**How to apply:** Keep the executable path configurable through `CHROMIUM_PATH`, with `/repl/tools/bin/chromium` as the local default in the Playwright configuration.