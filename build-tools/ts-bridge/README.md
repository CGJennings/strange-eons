# Java/TypeScript bridge script

## Overview
The Strange Eons (SE) package `ca.cgjennings.apps.arkham.plugins.typescript` contains
support code for transpiling TypeScript source to JavaScript that is compatible with
the SE plug-in API. On the Java side, the class `TSLanguageServices` is the entry point
for this support. This class creates a private script context that loads the TypeScript
compiler and language services, along with a *bridge script* that adapts calls and
datatypes from the Java side to the TypeScript library side and vice-versa.

This folder contains the source code, in TypeScript, for that bridge script.
The bridge is used for both `.ts` and `.js` editor language services
(including completion and quick info), so compiler options in the bridge
must preserve JavaScript support (`allowJs`/`checkJs`) as well as TypeScript.
On the Java side, editor support augments language-service context by scanning
scripts for `useLibrary(...)`, `importClass(...)`, and `importPackage(...)`
calls and adding inferred library sources and generated `.d.ts` stubs for
imported Java classes/packages.

Qualified runtime package expressions such as `new java.io.File(...)` are also
discovered from script text. The bridge asks `JavaTypes` for an ambient
namespace declaration on demand and therefore falls back to reflection for
Java SE and classes added by plug-ins. The initial source analysis and
language-service warmup run in the background when a script editor opens;
completion, hover, and completion-description requests are cached
asynchronously so they do not block Swing's event thread.

The authored library definitions under
`src/main/resources/resources/libraries/typescript` originated in the
Strange Eons documentation project (`script-lib-types`). They are loaded as
shared reference material and adapted from ambient modules into the global
scope used by `useLibrary(...)`. For the current application `common.d.ts`
takes precedence. Resource URL libraries can provide an adjacent `.d.ts`
file, while the original `.js` remains available for inference and dependency
discovery.

## Building

To build the bridge script, you must transpile the TypeScript source to JavaScript
and copy the result to the SE `typescript` package (`src/ca/cgjennings/apps/arkham/plugins/typescript`).
This is trivial if you have Node.js installed. From this folder, run `npm install` to
install the needed dependencies. Then you can build the bridge script by running
`npx tsc` (use `npx tsc -w` to watch and automatically rebuild when the source changes).

## Type definitions

The SE classes, interfaces, and other type information that the bridge script uses
are given minimal definitions in `java-types.d.ts`. These definitions only
reflect the subset of the SE API actually needed by the bridge script.
*These definitions must be kept in sync with the Java source code.*