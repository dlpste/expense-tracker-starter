---
description: Deploy the finance tracker app (run tests/lint, build production bundle, and push to staging)
---

# Deploy Skill

When invoking the `/deploy` skill, perform the following steps sequentially:

1. **Run Tests / Linting**:
   - Execute `npm run lint` (and any test suites if configured) to ensure code quality and correctness.
   - If tests or linting fail, stop and report the error.

2. **Build Production Bundle**:
   - Execute `npm run build` to bundle the React application for production into `dist/`.
   - Verify the build completes successfully.

3. **Push to Staging Area**:
   - Push the current branch or production build to the staging repository / environment (e.g., `git push origin main` or staging remote).
   - Report the successful deployment status.
