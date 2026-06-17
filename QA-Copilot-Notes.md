# QA Copilot Notes

## Day 1

### Learned
- package.json
- npm init -y
- TypeScript installation
- tsconfig.json

### Questions
- What is compilation?
- What is nodenext?

### Commands Used
npm init -y
npm install -D typescript
npx tsc --init

------------------------------------------------------------

## TypeScript Module Error

Error:

A top-level 'export' modifier cannot be used on value declarations in a CommonJS module when 'verbatimModuleSyntax' is enabled.

Cause:

Using ES Module syntax (export) while TypeScript configuration expected CommonJS behavior.

Temporary Fix:

Changed:

"verbatimModuleSyntax": true

to

"verbatimModuleSyntax": false

Learning:

CommonJS uses:
- require()
- module.exports

ES Modules use:
- import
- export

------------------------------------------------------------

## Debugging Lesson

Issue:
Parser returned "Unknown Error"

Root Cause:
String comparison mismatch.

Expected:
"TimeoutError"

Used:
"Timeout Error"

Learning:
String matching must be exact when using includes().

Debugging Rule:
Verify the actual input before changing logic.