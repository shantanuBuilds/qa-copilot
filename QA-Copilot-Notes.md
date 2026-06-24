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

------------------------

# Day 2

## Feature Added

Read Log File from Disk

Flow:

timeout-error.txt
        ↓
readLogFile()
        ↓
detectErrorType()
        ↓
Output

## New Concept

Node.js File System (fs)

Purpose:
Read and write files from disk.

Example:

import fs from "fs";

## New Function

readFileSync()

Definition:
Reads file contents synchronously and returns data immediately.

Example:

fs.readFileSync(path, "utf-8");

## New Architecture Concept

Separation of Concerns (SOC)

Definition:
Each file should have one responsibility.

Examples:

fileReader.ts
→ Read Files

logParser.ts
→ Analyze Logs

index.ts
→ Coordinate Application Flow

------------------------

# QA Copilot v0.3

## Failure Classification Engine

Supported Categories:

1. Timeout Error
2. Locator Error
3. Assertion Error

Purpose:

Convert raw Playwright failures into meaningful categories.

Flow:

Log File
    ↓
Classification Engine
    ↓
Error Category

Learning:

Classification is the process of assigning an input to a predefined category.

Examples:

TimeoutError
→ Timeout Error

strict mode violation
→ Locator Error

Expected:
→ Assertion Error