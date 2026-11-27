# Prompts 3 and 4: Questions after Phase 2

## Prompt 3 (verbatim)

```text
why this zip is so small
```

**AI answer (summary).** The zip contains only source files. It has no `node_modules` folder (the dependencies, usually tens of megabytes, which `npm install` downloads on your computer). It also has no lock file or build output, and the only image was a tiny SVG.

## Prompt 4 (verbatim)

```text
now what i will do
```

**AI answer (summary).** A numbered list: unzip and open the folder, check Node 18 or newer, run `npm install` and `npm run dev`, go through the six verification checks from the Phase 2 report, run `npm run build`, put the project under Git, then reply "Start Phase 3" or paste any error message.

## Context supplied

Only the conversation so far.

## Iterations and implementation

No code changed. These were questions about the previous output.

## Verification

Not applicable. The first answer can be checked by unzipping the file and looking inside.
