// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * Encapsulates a description and set of changes to perform that will
 * complete a complex editing operation.
 */
declare class CodeAction {
  description: string;
  changes: JavaObject<"java.util.List">;
  /**
   * Creates a code action with the specified description and changes, as well
   * as the original TS language service CodeAction object.
   * If the changes are applied, the language service should be notified
   * by calling `#applyAction()`.
   */
  constructor(p0: string, p1: JavaObject<"java.util.List">, p2: JavaObject<"java.lang.Object">);
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_typescript_CodeAction = CodeAction;

/**
 * Creates compilation roots for source files. The returned roots may
 * be shared.
 */
declare class CompilationFactory {
  static createStandalone(): CompilationRoot;
  /**
   * Returns an array of all compilation roots created for the open project.
   * This returns all of the shared roots that have been initialized so far,
   * not all of the possible roots.
   */
  static getProjectRoots(): CompilationRoot[];
  /**
   * Returns a shared compilation root for the project member. Typically, each
   * plug-in task folder has its own separate root, and there is one root for
   * the project as a whole.
   */
  static forMember(p0: JavaObject<"ca.cgjennings.apps.arkham.project.Member">): CompilationRoot;
  /**
   * Returns a compilation root for the specified file. If the
   * file is part of the open project, returns the same root that would
   * be returned for the file's project member. Otherwise, returns a
   * new standalone root.
   */
  static forFile(p0: JavaObject<"java.io.File">): CompilationRoot;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_typescript_CompilationFactory = CompilationFactory;

/**
 * Encapsulates a collection of script files that should be compiled together as
 * a unit. Files in a compilation unit can reference each other (for example,
 * by importing each other).
 */
declare class CompilationRoot {
  /**
   * Creates a new, empty compilation root.
   */
  constructor();
  /**
   * Creates a new, empty compilation root that uses the specified
   * language services instance.
   */
  constructor(p0: TSLanguageServices);
  /**
   * Adds a source file to the compilation root.
   * If an existing source has the same
   */
  add(p0: SourceUnit): void;
  /**
   * A convenience method that adds or updates a source file directly from
   * an identifier and script text. If a source unit exists for the identifier,
   * it will be updated. Otherwise a source unit will be created for the
   * identifier using the specified text.
   */
  add(p0: string, p1: string): SourceUnit;
  /**
   * Removes a source unit.
   */
  remove(p0: SourceUnit): void;
  /**
   * Returns the source unit for the specified identifier, or null if
   * there is no such source unit.
   */
  ["get"](p0: string): SourceUnit;
  /**
   * Returns an array of the identifiers for the added sources.
   */
  list(): string[];
  /**
   * Compiles a source unit.
   */
  compile(p0: string): CompiledSource;
  /**
   * Returns a list of diagnostic messages for a source unit.
   */
  getDiagnostics(p0: string, p1: boolean, p2: boolean): JavaObject<"java.util.List">;
  /**
   * Gathers a list of diagnostic messages in the background, passing them
   * to the specified callback once they are available.
   */
  getDiagnostics(p0: string, p1: boolean, p2: boolean, p3: JavaObject<"java.util.function.Consumer">): void;
  /**
   * Returns code completions for the specified position.
   */
  getCodeCompletions(p0: string, p1: number): CompletionInfo;
  /**
   * Returns additional details about a particular code completion.
   */
  getCodeCompletionDetails(p0: string, p1: number, p2: JavaObject<"ca.cgjennings.apps.arkham.plugins.typescript.CompletionInfo.Entry">): JavaObject<"ca.cgjennings.apps.arkham.plugins.typescript.CompletionInfo.EntryDetails">;
  /**
   * Returns a file's current navigation tree.
   */
  getNavigationTree(p0: string): NavigationTree;
  /**
   * Returns a file's current navigation tree.
   */
  getNavigationTree(p0: string, p1: JavaObject<"java.util.function.Consumer">): void;
  /**
   * Returns a quick overview at the node at the current position, or null.
   */
  getOverview(p0: string, p1: number): Overview;
  /**
   * Returns a version tag for the specified file.
   */
  getVersion(p0: string): string;
  /**
   * Returns a current script snapshot for the specified file.
   */
  getSnapshot(p0: string): JavaObject<"java.lang.Object">;
  /**
   * Set a base folder to create suggested identifiers relative to.
   * This can optionally be used by file-based compilation roots
   * to create identifiers using `#getSuggestedIdentifier(java.io.File)`.
   */
  setRootFile(p0: JavaObject<"java.io.File">): void;
  /**
   * Suggest an identifier for a file to be added to this compilation root.
   * The base class will make the file relative to the root file, if any,
   * and normalize the directory separator to `'/'`. Subclasses may
   * override this to implement other naming schemes.
   */
  getSuggestedIdentifier(p0: JavaObject<"java.io.File">): string;
  /**
   * Returns true if the specified identifier exists. If the identifier
   * is not already added to this root but a foot file has been set,
   * the base class will test if the identifier exists relative to the
   * root file. If the file exists, it will be added as as a new source
   * unit if `#fileCanBeAddedAutomatically(java.io.File) allowed`.
   */
  exists(p0: string): boolean;
  /**
   * Returns true if the specified identifier maps to a real object in the
   * the file system and that object is a directory. If there is a root
   * file, then the identifier must be a directory relative to the root file.
   * If there is no root file, then some identifier must have this
   * identifier as a parent path.
   */
  directoryExists(p0: string): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_typescript_CompilationRoot = CompilationRoot;

/**
 * Stores the result of compiling a source file.
 */
declare class CompiledSource {
  constructor();
  /**
   * The compilation root used to compile the file, if any.
   */
  compilationRoot: CompilationRoot;
  /**
   * File name of the original TypeScript file.
   */
  sourceFile: string;
  /**
   * File name of the transpiled JavaScript file.
   */
  jsFile: string;
  /**
   * Text of the transpiled JavaScript file.
   */
  js: string;
  /**
   * File name of the source map.
   */
  mapFile: string;
  /**
   * Text of the source map.
   */
  map: string;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_typescript_CompiledSource = CompiledSource;

/**
 * A collection of possible completions.
 */
declare class CompletionInfo {
  constructor();
  isMemberCompletion: boolean;
  isNewIdentifierLocation: boolean;
  isIncomplete: boolean;
  entries: JavaObject<"java.util.List">;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_typescript_CompletionInfo = CompletionInfo;

/**
 * Encapsulates a diagnostic message arising from the compilation process.
 */
declare class Diagnostic {
  code: number;
  message: string;
  file: string;
  line: number;
  col: number;
  offset: number;
  length: number;
  isWarning: boolean;
  constructor(p0: number, p1: string);
  constructor(p0: number, p1: string, p2: string, p3: number, p4: number, p5: number, p6: number);
  hasLocation(): boolean;
  toString(): string;
  toLongString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_typescript_Diagnostic = Diagnostic;

/**
 * Extended by classes that can be annotated with doc comments.
 * Not all comment parts may be present.
 */
declare class DocCommentable {
  constructor();
  kind: string;
  kindModifiers: string;
  name: string;
  display: string;
  documentation: string;
  source: string;
  tags: JavaObject<"java.util.List">;
  toMarkup(p0: JavaObject<"ca.cgjennings.text.MarkdownTransformer">, p1: string): string;
  getSignature(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_typescript_DocCommentable = DocCommentable;

/**
 * Content of a JSDoc tag.
 */
declare class DocTag {
  tag: string;
  name: string;
  text: string;
  constructor(p0: string, p1: string, p2: string);
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_typescript_DocTag = DocTag;

/**
 * A source unit that is stored on disk but may also be open in an editor. If
 * the file is being edited, then the file content will come from the editor.
 * Otherwise it will be updated from the file.
 */
declare class EditableSourceUnit {
  constructor(p0: string, p1: JavaObject<"java.io.File">);
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_typescript_EditableSourceUnit = EditableSourceUnit;

/**
 * A source unit whose content is linked to a file. The source unit
 * path does not need to match the actual file.
 */
declare class FileSourceUnit {
  constructor(p0: string, p1: JavaObject<"java.io.File">);
  /**
   * Returns the file that this source unit is updated from.
   */
  getFile(): JavaObject<"java.io.File">;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_typescript_FileSourceUnit = FileSourceUnit;

/**
 * Describes a series of atomic changes to be made to a file.
 * The file name may be null if the target is implied.
 */
declare class FileTextChanges {
  fileName: string;
  changes: JavaObject<"java.util.List">;
  isNewFile: boolean;
  constructor(p0: string, p1: boolean, p2: JavaObject<"java.util.List">);
  apply(p0: JavaObject<"ca.cgjennings.ui.textedit.CodeEditorBase">): void;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_typescript_FileTextChanges = FileTextChanges;

/**
 * Given a Java import, returns a `.d.ts` type definition file.
 */
declare class JavaTypes {
  /**
   * Given a Java import like "java.io.File", returns a `.d.ts` type
   * definition file for the class.
   */
  static getTypeScriptTypeInfo(p0: string): string;
  /**
   * Given a package import like "java.io" or "arkham.project", returns a
   * `.d.ts` definition file for top-level public classes in that package.
   */
  static getTypeScriptTypeInfoForPackage(p0: string): string;
  static normalizeScriptClassName(p0: string): string;
  static normalizeScriptPackageName(p0: string): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_typescript_JavaTypes = JavaTypes;

/**
 * Encapsulates a node in a tree of points of interest in a source file,
 * with the information needed to jump to those points.
 */
declare class NavigationTree {
  constructor(p0: string, p1: string, p2: string, p3: TextSpan);
  name: string;
  kind: string;
  kindModifiers: string;
  location: TextSpan;
  children: JavaObject<"java.util.List">;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_typescript_NavigationTree = NavigationTree;

/**
 * Short summary of the language node at a given file offset.
 */
declare class Overview {
  constructor();
  isEmpty(): boolean;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_typescript_Overview = Overview;

/**
 * Encapsulates the contents of a source file that may vary over time.
 * The actual content may come from anywhere, such as memory,
 * the file system, a network connection, etc. Source units are identified
 * by a path. Relative paths will be considered to be relative to the
 * `CompilationRoot` that contains them.
 */
declare class SourceUnit {
  /**
   * Creates a new, empty source unit.
   */
  constructor(p0: string);
  /**
   * Creates a new source unit and updates it with the specified initial text.
   */
  constructor(p0: string, p1: string);
  /**
   * Returns the unique identifier associated with this source unit.
   */
  getPath(): string;
  /**
   * Returns the current text of the document.
   * This is the text of the most recent
   * {@linkplain #update(java.lang.String) update}.
   */
  getText(): string;
  /**
   * Updates the text of the document.
   */
  update(p0: string): void;
  /**
   * Returns a string that uniquely identifies the current version.
   * After each change to the text this will return a different string.
   */
  getVersion(): string;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_typescript_SourceUnit = SourceUnit;

/**
 * Describes a single contiguous text edit as a range and replacement string.
 * This is used to describe the changes that should be made to a source file.
 */
declare class TextChange {
  /**
   * The text to replace the text span with.
   */
  newText: string;
  constructor(p0: number, p1: number, p2: string);
  /**
   * Applies the change to an open editor.
   */
  apply(p0: JavaObject<"ca.cgjennings.ui.textedit.CodeEditorBase">): void;
  /**
   * Applies the change to a string containing the original text.
   */
  apply(p0: string): string;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_typescript_TextChange = TextChange;

/**
 * Encapsulates a span of text, with a start offset and length.
 */
declare class TextSpan {
  /**
   * The start offset from the beginning of the text.
   */
  start: number;
  /**
   * The length of the span.
   */
  length: number;
  constructor(p0: number, p1: number);
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_typescript_TextSpan = TextSpan;

/**
 * Provides low-level access to TypeScript language services from Java.
 * Methods of this class delegate to a service provider that runs in
 * another thread. Each method generally comes in two flavours:
 * a synchronous version that blocks until the operation completes, or a
 * version which accepts a callback. When callbacks are used, the
 * callback is always invoked on the event dispatch thread. Synchronous
 * methods can be called from any thread.
 * 
 * <p>For most purposes, it is easier and more convenient to use a
 * `CompilationRoot` to access these services.
 */
declare class TSLanguageServices {
  /**
   * Returns the shared default instance.
   */
  static getShared(): TSLanguageServices;
  /**
   * Creates a new language service. The new service will immediately start
   * loading in another thread. Since language service instances are expensive
   * to create and designed to be shared, use the {@linkplain #getShared() shared}
   * instance unless you know what you are doing.
   */
  constructor();
  /**
   * Return whether the services have finished loading and begun accepting
   * commands.
   */
  isLoaded(): boolean;
  /**
   * Releases resources consumed by the services when no longer needed.
   * The result of using this instance after calling this method is
   * undefined.
   */
  dispose(): void;
  /**
   * Gets the services library version as a string.
   */
  getVersion(p0: JavaObject<"java.util.function.Consumer">): void;
  /**
   * Gets the services library version as a string.
   */
  getVersion(): string;
  /**
   * Returns the raw TypeScript service library JS object
   * for development and debugging.
   */
  getServicesLib(p0: JavaObject<"java.util.function.Consumer">): void;
  /**
   * Returns the raw TypeScript service library JS object
   * for development and debugging.
   */
  getServicesLib(): JavaObject<"java.lang.Object">;
  static debugRestart(): void;
  /**
   * Performs a simple transpilation of a single file to JavaScript code.
   * Performs no type checking and reports no errors.
   */
  transpile(p0: string, p1: string, p2: JavaObject<"java.util.function.Consumer">): void;
  /**
   * Performs a simple transpilation of a single file to JavaScript code.
   * Performs no type checking and reports no errors.
   */
  transpile(p0: string, p1: string): string;
  /**
   * Creates a script snapshot from the text of a script.
   */
  createSnapshot(p0: string): JavaObject<"java.lang.Object">;
  /**
   * Creates a language service host from the given root.
   */
  createLanguageServiceHost(p0: CompilationRoot): JavaObject<"java.lang.Object">;
  /**
   * Creates a language service instance from the given root.
   */
  createLanguageService(p0: CompilationRoot): JavaObject<"java.lang.Object">;
  /**
   * Creates a language service instance from the given host.
   */
  createLanguageService(p0: JavaObject<"java.lang.Object">): JavaObject<"java.lang.Object">;
  /**
   * Compiles a source file.
   */
  compile(p0: JavaObject<"java.lang.Object">, p1: string, p2: JavaObject<"java.util.function.Consumer">): void;
  /**
   * Compiles a source file.
   */
  compile(p0: JavaObject<"java.lang.Object">, p1: string): CompiledSource;
  /**
   * Returns a list of diagnostic messages for a file.
   */
  getDiagnostics(p0: JavaObject<"java.lang.Object">, p1: string, p2: boolean, p3: boolean, p4: JavaObject<"java.util.function.Consumer">): void;
  /**
   * Returns a list of diagnostic messages for a file.
   */
  getDiagnostics(p0: JavaObject<"java.lang.Object">, p1: string, p2: boolean, p3: boolean): JavaObject<"java.util.List">;
  /**
   * Returns a collection of code completions or null.
   */
  getCodeCompletions(p0: JavaObject<"java.lang.Object">, p1: string, p2: number): CompletionInfo;
  /**
   * Returns further details about a code completion returned from
   * `#getCodeCompletions(java.lang.Object, java.lang.String, int)`.
   */
  getCodeCompletionDetails(p0: JavaObject<"java.lang.Object">, p1: string, p2: number, p3: JavaObject<"ca.cgjennings.apps.arkham.plugins.typescript.CompletionInfo.Entry">): JavaObject<"ca.cgjennings.apps.arkham.plugins.typescript.CompletionInfo.EntryDetails">;
  /**
   * Returns a file's current navigation tree.
   */
  getNavigationTree(p0: JavaObject<"java.lang.Object">, p1: string, p2: JavaObject<"java.util.function.Consumer">): void;
  /**
   * Returns a file's current navigation tree.
   */
  getNavigationTree(p0: JavaObject<"java.lang.Object">, p1: string): NavigationTree;
  /**
   * Returns a tool tip of information about the specified position.
   */
  getOverview(p0: JavaObject<"java.lang.Object">, p1: string, p2: number): Overview;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_typescript_TSLanguageServices = TSLanguageServices;

