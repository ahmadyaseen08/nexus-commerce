# Prompts 9 and 10: Was Phase 7 needed?

## Prompt 9 (verbatim)

```text
ive checked bugs side by side why 7 is required
```

**AI answer (summary).** Phase 7 was not required: it was added in the AI's own plan and was never part of the approved Phase 1. Since the student had already tested the app, the testing part was done. It listed what could still be useful for a capstone: a production build check, the React Router fallback for deployment, a fuller README, and a write-up, and asked what the capstone requires.

## Prompt 10 (verbatim)

```text
start 7
```

**What the AI did.** It started wrap-up checks only:

- A search for undefined variables in the source: nothing reported.
- A colour-contrast calculation: 15 of 16 pairs passed; white text on `#3b82f6` failed (3.68:1).
- It also looked for a router package or browser available offline: none was found.

No project files were changed in this turn. The student then redirected the work with prompt 11 (see 09-final-submission-prep.md).

## Context supplied

The conversation so far, and the student's statement that they had already checked bugs.

## Iterations

This pair is itself an iteration: the student pushed back on scope, and the AI agreed that Phase 7 was optional.

## Verification

The contrast result is repeated in `docs/testing.md` section 3 and 6.
