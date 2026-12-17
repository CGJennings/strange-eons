# JavaDoc to TypeScript declarations

This standalone build tool uses the JDK doclet API to emit package-level
ambient `.d.ts` declarations for the public Strange Eons Java API.

Run it from the repository root:

```bash
mvn -f build-tools/ts-types/pom.xml package -DskipTests
```

Or use the VS Code task **Generate TypeScript types from JavaDoc**.

Generated files are written to
`src/main/resources/resources/libraries/typescript/java`. They are copied
into the application with the other resources. The code-completion bridge
loads a generated package declaration when available and falls back to runtime
reflection when it is absent, stale, or unavailable.

The output is limited to Strange Eons/project source and documentation. It
does not copy JDK implementation comments or JDK API documentation; Java SE
types continue to use the reflection fallback. This avoids redistributing
Java standard-library documentation with uncertain licensing.

Generated files are derived from Strange Eons source comments and therefore
carry the same repository license and provenance as those sources.
