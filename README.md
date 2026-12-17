# NightShield Sandbox

A deliberately small local TypeScript test project for NightShield's future authorized remediation exercises. It summarizes local handover tasks; it has no network calls, credentials, autonomous agents or security vulnerabilities intentionally added.

## Baseline

Requires Node >=22.18.0 and npm. Run `npm ci --ignore-scripts`, `npm run build`, and `npm test`. Tests use Node's built-in test runner and do not call external services. No coverage report is configured.

## Intentional code-quality candidates

These are **candidates**, not asserted Sonar results. Actual findings, rule activation and IDs must be verified on the first authorized SonarQube Cloud analysis. No findings have been fabricated or suppressed.

1. `src/handover.ts`: `unusedSummaryLabel` is unused. Expected repair: remove the declaration without changing the summary. Potential rule: unused local variables (S1481).
2. `src/count.ts`: the branches for one and multiple tasks return identical text. Expected repair: combine the equivalent cases while preserving zero, positive and invalid-input behavior. Potential rule: identical conditional branches (S1871).

3. `src/status.ts`: both branches return exactly the same value. TypeScript rule `S3923` was confirmed active in the project's Sonar way core profile. Expected repair: remove the conditional and return the shared value; the two-state functional test must remain unchanged. This local fixture has not yet been analyzed and its detection is not guaranteed.

Functional tests deliberately pass in the baseline; a quality gate may fail or pass depending on the active quality profile, new-code definition and gate. Do not change rules or suppress issues to manufacture a pass.

## Future GitHub / SonarQube Cloud connection — owner approval required

Nothing is provisioned, published or analyzed by preparing this repository. After explicit separate approval:

1. Create a GitHub repository and push the reviewed local branch. Ensure GitHub Actions usage is within the owner's zero-additional-spend limits before enabling it.
2. In SonarQube Cloud's EU instance, import the GitHub repository into organization `flashvenkat`. Select GitHub Actions as the analysis method; disable automatic analysis if it conflicts with CI-based analysis.
3. Confirm that `sonar-project.properties` names the assigned project key, `flashvenkat_nightshield-sandbox`.
4. In GitHub repository Settings → Secrets and variables → Actions, add `SONAR_TOKEN` using a Sonar token authorized to execute analysis. Do not commit, print, or share the token. This is distinct from the `SONARQUBE_TOKEN` used by the NightShield MCP client.
5. Review the workflow, action versions, branch protection and billing limits before pushing the configuration. Workflow tests run on main pushes and PRs targeting main. The Sonar job excludes fork PRs because repository secrets are unavailable to them.
6. Run the first approved main-branch CI analysis and inspect actual Sonar issues and the quality gate. PR analysis targets main. A passing PR quality gate applies to new code and does not by itself prove a pre-existing main-branch issue is fixed. Correlating an analysis and gate to an exact PR head requires additional verification before automated remediation is trusted.

The scanner waits for its quality gate; a failed or unavailable gate fails the analysis job. A first analysis may have no usable prior baseline. This repository is not evidence of a successful remote workflow until an actual authorized run is reviewed.
