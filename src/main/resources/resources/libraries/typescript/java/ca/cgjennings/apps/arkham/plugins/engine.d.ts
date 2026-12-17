// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * This abstract base class is used to build tools that aid script code
 * developers. It parses script files into an abstract syntax tree and then null {@linkplain #processTree(org.mozilla.javascript.ast.AstRoot) provides the tree root} to the concrete subclass.
 */
declare class AbstractUtilityParser {
  /**
   * Creates a new utility parser.
   */
  constructor();
  /**
   * Parses the specified script.
   */
  parse(p0: string): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_engine_AbstractUtilityParser = AbstractUtilityParser;

/**
 * An error reporter that does not generate any output. This is useful primarily
 * when performing internal processing on scripts.
 */
declare class NoOpErrorReporter {
  constructor();
  warning(p0: string, p1: string, p2: number, p3: string, p4: number): void;
  error(p0: string, p1: string, p2: number, p3: string, p4: number): void;
  runtimeError(p0: string, p1: string, p2: number, p3: string, p4: number): JavaObject<"org.mozilla.javascript.EvaluatorException">;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_engine_NoOpErrorReporter = NoOpErrorReporter;

declare class ScriptEngineFactoryBase {
  constructor();
  getName(): string;
  getEngineName(): string;
  getEngineVersion(): string;
  getLanguageName(): string;
  getLanguageVersion(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_engine_ScriptEngineFactoryBase = ScriptEngineFactoryBase;

/**
 * Implementation of `ScriptEngine` for Strange Rhino, the modified
 * Mozilla Rhino build used for Strange Eons scripts.
 */
declare class SEScriptEngine {
  getFactory(): JavaObject<"javax.script.ScriptEngineFactory">;
  eval(p0: JavaObject<"java.io.Reader">, p1: JavaObject<"javax.script.ScriptContext">): JavaObject<"java.lang.Object">;
  eval(p0: string, p1: JavaObject<"javax.script.ScriptContext">): JavaObject<"java.lang.Object">;
  /**
   * Create a new bindings instance, used to define script values in a
   * `ScriptContext` to make them available to a running script. This
   * will return bindings that can correctly handle keys that link to setting
   * values and translated strings.
   */
  createBindings(): JavaObject<"javax.script.Bindings">;
  invokeFunction(p0: string, ...p1: JavaObject<"java.lang.Object">[]): JavaObject<"java.lang.Object">;
  invokeMethod(p0: JavaObject<"java.lang.Object">, p1: string, ...p2: JavaObject<"java.lang.Object">[]): JavaObject<"java.lang.Object">;
  getInterface(p0: JavaObject<"java.lang.Class">): JavaObject<"java.lang.Object">;
  getInterface(p0: JavaObject<"java.lang.Object">, p1: JavaObject<"java.lang.Class">): JavaObject<"java.lang.Object">;
  compile(p0: string): JavaObject<"javax.script.CompiledScript">;
  compile(p0: JavaObject<"java.io.Reader">): JavaObject<"javax.script.CompiledScript">;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_engine_SEScriptEngine = SEScriptEngine;

/**
 * A script engine factory that provides access to the Strange Rhino scripting
 * engine via the JSR 223 scripting API. This is a lower-level API than using
 * `ScriptMonkey`, but a higher-level API than using Strange Rhino
 * directly.
 */
declare class SEScriptEngineFactory {
  /**
   * Creates a script engine factory for Strange Eons scripts.
   */
  constructor();
  /**
   * Returns a standard shared instance of this factory.
   */
  static getDefaultFactory(): SEScriptEngineFactory;
  /**
   * Returns a standard script engine using the shared script engine factory.
   */
  static getDefaultScriptEngine(): SEScriptEngine;
  /**
   * Returns a new script engine created by this factory instance.
   */
  getScriptEngine(): SEScriptEngine;
  /**
   * Makes the current thread a "utility thread". A utility thread is a
   * separate thread used to run an extensive JavaScript-based tool. Calling
   * this alters the behaviour of all script engines created in the thread.
   * For example, engines in the thread will ignore warnings regardless of the
   * global warning preference.
   */
  static makeCurrentThreadAUtilityThread(): void;
  /**
   * Returns whether the current thread is a standard thread or a utility
   * thread.
   */
  static isStandardThread(): boolean;
  /**
   * Returns a short string that describes the version of script engines
   * produced by this factory.
   */
  static getVersion(): string;
  /**
   * Returns `true` the scripting system will report warnings in
   * addition to errors.
   */
  static getWarningsEnabled(): boolean;
  /**
   * Sets whether the scripting system will report warnings in addition to
   * errors.
   */
  static setWarningsEnabled(p0: boolean): void;
  /**
   * Sets whether warnings will be promoted to errors.
   */
  static getWarningsAreTreatedAsErrors(): boolean;
  /**
   * Gets whether warnings will be promoted to errors.
   */
  static setWarningsAreTreatedAsErrors(p0: boolean): void;
  /**
   * Returns the optimization level that will be applied to scripts.
   */
  static getOptimizationLevel(): number;
  /**
   * Sets the optimization level that will be applied to scripts. Valid values
   * include -1 (interpret only, no compilation), 0 (compile without
   * optimization), or 1 through 9 (enable successive degrees of optimization;
   * in practice not all levels may have distinct effects).
   */
  static setOptimizationLevel(p0: number): void;
  /**
   * Returns whether debugging information will be generated for parsed
   * scripts.
   */
  static isDebugInfoEnabled(): boolean;
  /**
   * Sets whether debugging information will be generated for parsed scripts.
   * If this is enabled, it may limit the optimization level that is
   * effectively applied to executed scripts.
   */
  static setDebugInfoEnabled(p0: boolean): void;
  getNames(): JavaObject<"java.util.List">;
  getExtensions(): JavaObject<"java.util.List">;
  getMimeTypes(): JavaObject<"java.util.List">;
  getParameter(p0: string): JavaObject<"java.lang.Object">;
  getMethodCallSyntax(p0: string, p1: string, ...p2: string[]): string;
  getOutputStatement(p0: string): string;
  getProgram(...p0: string[]): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_engine_SEScriptEngineFactory = SEScriptEngineFactory;

/**
 * The exception class that wraps all exceptions thrown by the underlying script
 * engine(s). Unlike the base `ScriptException`, allows a cause to be
 * specified along with a file position.
 */
declare class SEScriptException {
  constructor(p0: string);
  constructor(p0: JavaObject<"java.lang.Exception">);
  constructor(p0: string, p1: string, p2: number);
  constructor(p0: string, p1: string, p2: number, p3: JavaObject<"java.lang.Throwable">);
  constructor(p0: string, p1: string, p2: number, p3: number);
  constructor(p0: string, p1: string, p2: number, p3: number, p4: JavaObject<"java.lang.Throwable">);
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_engine_SEScriptException = SEScriptException;

/**
 * A script bindings implementation that allows access to Settings using
 * variable names that start with $, UI strings using names that start with
 * @, and game strings using names that start with #. It also defines
 * the "magic" variables <b>Editor</b> and <b>Component</b>.
 */
declare class SettingBindings {
  constructor(p0: JavaObject<"javax.script.Bindings">);
  constructor(p0: JavaObject<"javax.script.Bindings">, p1: JavaObject<"resources.Settings">);
  put(p0: string, p1: JavaObject<"java.lang.Object">): JavaObject<"java.lang.Object">;
  ["get"](p0: JavaObject<"java.lang.Object">): JavaObject<"java.lang.Object">;
  putAll(p0: JavaObject<"java.util.Map">): void;
  containsKey(p0: JavaObject<"java.lang.Object">): boolean;
  containsValue(p0: JavaObject<"java.lang.Object">): boolean;
  remove(p0: JavaObject<"java.lang.Object">): JavaObject<"java.lang.Object">;
  size(): number;
  isEmpty(): boolean;
  clear(): void;
  keySet(): JavaObject<"java.util.Set">;
  values(): JavaObject<"java.util.Collection">;
  entrySet(): JavaObject<"java.util.Set">;
  /**
   * Returns the settings used to look up $ variables.
   */
  getSettings(): JavaObject<"resources.Settings">;
  /**
   * Sets the settings used to look up $ and $$ variables.
   */
  setSettings(p0: JavaObject<"resources.Settings">): void;
  /**
   * Returns the `Language` used to look up @ variables.
   */
  getUILanguage(): JavaObject<"resources.Language">;
  /**
   * Returns the `Language` used to look up @ variables.
   */
  setUILanguage(p0: JavaObject<"resources.Language">): void;
  /**
   * Returns the `Language` used to look up # variables.
   */
  getGameLanguage(): JavaObject<"resources.Language">;
  /**
   * Returns the `Language` used to look up # variables.
   */
  setGameLanguage(p0: JavaObject<"resources.Language">): void;
  /**
   * Sets whether the bindings will report $-notation variables that have a
   * `null` value are undefined.
   */
  static setUndeclaredSettingWarningsEnabled(p0: boolean): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_engine_SettingBindings = SettingBindings;

/**
 * Determines the compile-time errors and warnings in a script without executing
 * the script.
 */
declare class SyntaxChecker {
  /**
   * Creates a new syntax checker.
   */
  constructor();
  parse(p0: string): void;
  /**
   * Returns an array of the errors and warnings generated by the
   * most-recently parsed script.
   */
  getErrors(): JavaObject<"ca.cgjennings.apps.arkham.plugins.engine.SyntaxChecker.SyntaxError">[];
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_engine_SyntaxChecker = SyntaxChecker;

/**
 * An error reporter that displays warnings.
 */
declare class WarningErrorReporter {
  static getShared(p0: JavaObject<"org.mozilla.javascript.ErrorReporter">): WarningErrorReporter;
  constructor(p0: JavaObject<"org.mozilla.javascript.ErrorReporter">);
  warning(p0: string, p1: string, p2: number, p3: string, p4: number): void;
  error(p0: string, p1: string, p2: number, p3: string, p4: number): void;
  runtimeError(p0: string, p1: string, p2: number, p3: string, p4: number): JavaObject<"org.mozilla.javascript.EvaluatorException">;
  /**
   * Returns whether an error should be considered a true error, or filtered
   * out.
   */
  static acceptError(p0: string, p1: boolean): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_engine_WarningErrorReporter = WarningErrorReporter;

