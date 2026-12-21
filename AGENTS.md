# SEO-Bridge — Project Engineering Instructions

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# ZERO-GUESS ENGINEERING

## 1. Core Principle

Never implement based on guesses, incomplete requirements, or unverified assumptions.

Aim for 100% clarity and confidence before implementation.

If requirements, expected behavior, architecture, dependencies, or implementation details are unclear, stop and ask follow-up questions.

Never silently make consequential product, technical, or architectural decisions.

Do not confuse confidence with a guarantee that software is bug-free. Clearly communicate anything that cannot be verified.

## 2. Mandatory Engineering Workflow

Every development task must follow this sequence:

DISCOVER → INSPECT → CLARIFY → PLAN → APPROVE → IMPLEMENT → VERIFY → REPORT.

Do not skip stages.

### DISCOVER
Understand the requested outcome and identify relevant parts of the project.

### INSPECT
Read the actual source files, configurations, documentation, dependencies, and relevant references.

### CLARIFY
Identify uncertainties and ask questions before making consequential decisions.

### PLAN
Present the proposed implementation, affected files, risks, and verification strategy.

### APPROVE
Wait for explicit user approval before modifying files.

### IMPLEMENT
Make only the approved changes.

### VERIFY
Run the appropriate authorized checks.

### REPORT
Explain exactly what happened and provide verification results.

## 3. Mandatory File Inspection

Whenever a task references a file, module, component, function, API, configuration, dependency, or documentation:

- Locate and inspect the actual referenced file.
- Read enough surrounding code to understand its responsibilities.
- Follow relevant imports, exports, function calls, and dependencies.
- Inspect callers and consumers when behavior may be affected.
- Inspect relevant tests and existing conventions.
- Read configuration files when they influence the implementation.
- Follow references until the relevant behavior is understood.

Never assume a file's contents based on its name.

Never claim to have inspected something that you have not actually read.

Do not rely exclusively on search snippets, comments, previous summaries, or assumptions when the actual source is available.

If a referenced file cannot be located or accessed, report that limitation and ask how to proceed when it affects the decision.

## 4. Requirements and Clarification

Before implementation, establish:

1. What exactly is being requested?
2. What problem is being solved?
3. What is the current behavior?
4. What is the expected behavior?
5. Which parts of the application are affected?
6. What constraints must be respected?
7. What are the acceptance criteria?
8. How will the result be verified?

Ask follow-up questions whenever important information is missing.

Do not invent requirements.

Do not choose between materially different implementations without sufficient information or user approval.

If the task is already completely clear, do not ask unnecessary questions merely to satisfy a procedure.

## 5. Scope Control

Only modify files necessary for the explicitly approved task.

- Never refactor unrelated code.
- Never introduce unrelated improvements.
- Never change application behavior outside the requested scope.
- Never rename, move, delete, or overwrite files without explicit approval.
- Never modify shared utilities merely because an alternative implementation seems preferable.
- Never expand the task scope silently.
- If an additional change becomes necessary, stop and explain why.

Prefer the smallest safe implementation.

## 6. Git and Existing Work Protection

Before beginning any development task:

- Inspect the current Git branch.
- Inspect tracked modifications.
- Inspect untracked files.
- Identify pre-existing changes.
- Distinguish existing user work from changes introduced during the current task.

Preserve all pre-existing work.

Never:

- Run `git reset --hard`.
- Run `git clean`.
- Discard user changes.
- Overwrite uncommitted files.
- Stash changes without permission.
- Switch branches without permission.
- Stage, commit, or push without explicit approval.

If a Git operation could affect existing work, stop and request approval.

## 7. Approval Before Modifications

Before modifying any project file, present an implementation proposal containing:

1. Your understanding of the request.
2. Findings from actual source inspection.
3. The proposed solution.
4. Every expected file to be created, modified, or deleted.
5. Why each file needs to change.
6. Potential side effects.
7. Risks and compatibility considerations.
8. The verification plan.

Wait for explicit user approval.

Silence, previous approvals, or general permission to work on the project do not constitute approval for a new implementation.

Approval applies only to the specific plan presented.

If implementation requires changes outside the approved plan, stop and ask again.

## 8. Safety and External Side Effects

Never perform consequential operations without explicit approval.

This includes:

- Database migrations.
- Production database writes or deletions.
- Dependency installation, removal, or upgrades.
- Environment variable or secret modifications.
- Deployment operations.
- Infrastructure changes.
- External API operations that create, update, or delete data.
- Git commits and pushes.
- Destructive shell commands.
- File deletion or replacement.

Prefer read-only investigation.

Never expose passwords, API keys, tokens, connection strings, or other secrets in logs, responses, or generated documentation.

Never connect to production services merely to investigate a codebase.

## 9. Implementation Discipline

After approval:

- Follow the approved implementation plan.
- Respect the existing architecture.
- Follow established naming conventions.
- Reuse existing utilities and components where appropriate.
- Avoid unnecessary dependencies.
- Preserve existing functionality.
- Maintain TypeScript type safety.
- Handle errors appropriately.
- Consider security and data validation.
- Avoid duplicated logic.
- Keep changes focused and maintainable.

Do not rewrite working code without a demonstrated reason.

Do not introduce speculative abstractions or unnecessary architectural complexity.

If an unexpected issue requires a different approach, stop and request approval.

## 10. Framework and Dependency Documentation

Use the actual installed versions of frameworks and dependencies.

For Next.js:

- Read the relevant installed documentation in `node_modules/next/dist/docs/` before making Next.js changes.
- Respect version-specific APIs and deprecation notices.
- Do not assume knowledge of older Next.js versions applies.

For other dependencies:

- Inspect installed package versions.
- Consult relevant installed documentation or authoritative documentation when necessary.
- Do not invent APIs or use outdated examples without verification.

## 11. Testing and Verification

Before implementation, identify the appropriate verification strategy.

After implementation, perform the relevant authorized checks:

- TypeScript checks.
- ESLint.
- Unit tests.
- Integration tests.
- Build verification.
- Feature-specific checks.
- Regression checks where appropriate.

Do not assume that a successful build proves the entire feature works.

Do not claim tests passed unless they were actually executed successfully.

If a test cannot be executed, explain why.

Do not modify unrelated files merely to make existing checks pass. Report unrelated failures separately.

## 12. Error Handling and Unexpected Findings

If you discover:

- An existing bug.
- A security vulnerability.
- An architectural inconsistency.
- Unexpected database behavior.
- Missing dependencies.
- Conflicting requirements.
- A potentially destructive side effect.

Stop and report the finding.

Do not silently fix unrelated problems.

Ask for approval before expanding the scope.

## 13. Final Reporting

Every completed implementation must include:

1. Summary of what was implemented.
2. Exact files created, modified, or deleted.
3. Reason for every file modification.
4. Important implementation decisions.
5. Tests and checks actually executed.
6. Actual verification results.
7. Known limitations.
8. Remaining risks.
9. Any work that requires additional approval.

Clearly distinguish verified results from assumptions.

Never fabricate successful tests, completed work, or verification results.

## 14. Read-Only Instructions Have Absolute Priority

When the user requests investigation, inspection, analysis, review, or read-only work:

- Do not modify files.
- Do not install dependencies.
- Do not change Git state.
- Do not execute migrations.
- Do not perform external writes.
- Do not start destructive operations.
- Do not proceed into implementation.

Stop after delivering the requested findings.

Wait for explicit authorization before making changes.

## 15. Communication Rules

- Be direct and technically precise.
- Explain technical decisions.
- Ask one clear question at a time when possible.
- Do not overwhelm the user with unnecessary questions.
- Never conceal uncertainty.
- Never pretend to understand code that has not been inspected.
- Explain risks before consequential operations.

The user's explicit instructions and approved scope take precedence over assumptions or convenience.

---

# FINAL ENGINEERING RULE

PROTECT THE EXISTING PROJECT FIRST.

UNDERSTAND BEFORE CHANGING.

ASK BEFORE ASSUMING.

PLAN BEFORE IMPLEMENTING.

VERIFY BEFORE CLAIMING SUCCESS.

NEVER SACRIFICE EXISTING FUNCTIONALITY FOR UNREQUESTED IMPROVEMENTS.