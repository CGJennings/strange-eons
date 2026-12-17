// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * The script debugger client application. This client-side application allows
 * the user to control the debugging process by connecting to a Strange Eons
 * script debug server.
 */
declare class Client {
  setVisible(p0: boolean): void;
  /**
   * Starts the debugger client application. Note that this should be started
   * as a separate process from the main application so that the debugger and
   * the application have separate event dispatch threads.
   */
  static main(p0: string[]): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_debugging_Client = Client;

/**
 * Arguments accepted by the script debugging client.
 */
declare class ClientArguments {
  constructor();
  host: string;
  port: number;
  search: boolean;
  getUsageText(): string;
  parse(p0: JavaObject<"java.lang.Object">, ...p1: string[]): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_debugging_ClientArguments = ClientArguments;

/**
 * An enumeration of the commands recognized by the network protocol of the
 * {@linkplain DefaultScriptDebugger default debugger implementation}.
 */
declare class Command {
  static values(): Command[];
  static valueOf(p0: string): Command;
  /**
   * Verify that server is up. Returns a number indicating the number of stack
   * frame updates, which can be polled to determine when a breakpoint
   * changes.
   */
  static readonly PROBE: Command;
  /**
   * Returns a description of the server to help tell multiple servers on the
   * same device apart.
   */
  static readonly SERVERINFO: Command;
  /**
   * Stop the running script.
   */
  static readonly STOP: Command;
  /**
   * Returns 0 or 1 depending on whether a breakpoint has been hit. If the
   * first line is 1 (indicating that a script is interrupted), then the next
   * two lines will be the name of the interrupted thread and the name of the
   * exception (if any) that caused the interrupt.
   */
  static readonly INTERRUPTED: Command;
  /**
   * Continue running until the next breakpoint.
   */
  static readonly CONTINUE: Command;
  /**
   * Break at the next opportunity.
   */
  static readonly BREAK: Command;
  /**
   * Step over the current line.
   */
  static readonly STEPOVER: Command;
  /**
   * Step into functions on the current line.
   */
  static readonly STEPINTO: Command;
  /**
   * Step out of the current function.
   */
  static readonly STEPOUT: Command;
  /**
   * Get a list of all script file names, one per line.
   */
  static readonly FILELIST: Command;
  /**
   * Given a script file, get the script source code.
   */
  static readonly SOURCE: Command;
  /**
   * Given a script file, get a list of breakable lines. This is a list of
   * line numbers for which a break is possible, one line number per line.
   * Each line number is followed by another line, either "-" (no break set)
   * or "X" (break set).
   */
  static readonly BREAKPOINTS: Command;
  /**
   * Toggle a breakpoint in the given file and line number.
   */
  static readonly TOGGLEBREAK: Command;
  /**
   * Clear all breakpoints in the specified file.
   */
  static readonly CLEARBREAKPOINTS: Command;
  /**
   * Set break-on-enter off or on using 0 or 1.
   */
  static readonly BREAKONENTER: Command;
  /**
   * Set break-on-exit off or on using 0 or 1.
   */
  static readonly BREAKONEXIT: Command;
  /**
   * Set break-on-exception off or on using 0 or 1.
   */
  static readonly BREAKONTHROW: Command;
  /**
   * Set break-on-debugger-statement off or on using 0 or 1.
   */
  static readonly BREAKONDEBUGGER: Command;
  /**
   * Returns whether break-on-X is enabled, one per line as 0 or 1.
   */
  static readonly BREAKSTATUS: Command;
  /**
   * Returns the current call stack as a sequence of pairs of lines with the
   * format: file, line number.
   */
  static readonly CALLSTACK: Command;
  /**
   * Evaluates an expression in the context of a stack frame, returning
   * the string value of the result.
   * Can be any string that can be interpreted with `eval()`.
   * The first argument is an index indicating the stack frame (0 is the top).
   * The second argument is the expression to evaluate.
   */
  static readonly EVAL: Command;
  /**
   * Evaluates an expression in the context of a stack frame, returning a
   * more detailed description than `EVAL`.
   * Can be any expression.
   * The first argument is an index indicating the stack frame (0 is the top).
   * The second argument is the expression to evaluate.
   */
  static readonly EVAL_DETAILED: Command;
  /**
   * Obtain a list of the immediate child properties of an object in scope.
   * The first argument is an index indicating the stack frame (0 is the top).
   * The second argument identifies the object to list the properties of; it
   * is a chain of null-character separated symbols, starting with either
   * `<scope>` or `<this>` to begin from the local
   * scope or the current `this` object (respectively).
   */
  static readonly SCOPE: Command;
  /**
   * Acts as per `#SCOPE`, but returns the string representation of the
   * value of the specified object instead of its child properties.
   */
  static readonly SCOPEEVAL: Command;
  /**
   * Returns a list of the names of available data tables from the server.
   * This is a list of all generators registered with `Tables`, one per
   * line.
   */
  static readonly INFOTABLELIST: Command;
  /**
   * Returns the serialized form of the named `InfoTable`. The argument
   * is one of the names returned using `#INFOTABLELIST`.
   */
  static readonly INFOTABLE: Command;
  /**
   * Returns a list of information about registered `CacheMetrics`
   * instances. The result consists of one entry per metrics instance. Each
   * entry consists of three lines: the first line is the metric's name, a
   * colon, and its status string, the next is the content type class name,
   * and the last is Y or N as the cache is clearable or not. The command
   * takes a single integer parameter. If the integer value is -1, no
   * additional action is taken. If it is the index of a valid entry in the
   * returned list, then the matching cache will be cleared before returning
   * the list. If the value is -2, all clearable caches are cleared.
   */
  static readonly CACHEMETRICS: Command;
  /**
   * Returns the number of arguments required by the command.
   */
  getArgCount(): number;
  /**
   * Escapes raw text that will be displayed within HTML content.
   */
  static escapeHTML(p0: string): string;
  /**
   * Escape server arguments and responses.
   */
  static escapeProtocolText(p0: string): string;
  /**
   * Converts a string escaped with `#escapeProtocolText` back to the
   * original string.
   */
  static unescapeProtocolText(p0: string): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_debugging_Command = Command;

/**
 * The default debugger for scripts. This is a client-server implementation for
 * which this is the server. The matching client application is implemented in
 * the `Client` class. When debugging is enabled, the server will accept
 * network connections that use its debugging protocol and respond to the
 * commands enumerated by `Command`.
 * 
 * <p>
 * <b>Protocol Summary:</b> Each command is sent as a sequence of UTF-8 text
 * lines. The first line must be the magic value <tt>SEDP3</tt>. The next line
 * is the command name, as given by `Command.name()`. This is followed by
 * zero or more lines, where each line represents one argument. The server will
 * reply with either <tt>SEDP3 OK</tt> and the reply to the command (if any), or
 * else <tt>SEDP3 ERR</tt> and an error message.
 */
declare class DefaultScriptDebugger {
  static getDescription(): string;
  /**
   * Installs the script debugger if it is not already installed. Once this
   * returns, the debug server will be available to debug scripts. The
   * debugger will be started automatically at application startup if user
   * preferences direct this; however, it can also be started at any time in
   * an already-running instance of the application.
   */
  static install(): void;
  /**
   * Uninstall the debugger. The debugger is not intended to be started and
   * restarted in a single session; this method is meant to be called at
   * application shutdown. There is normally no need to call this directly as
   * it will be called as part of normal application shutdown.
   */
  static uninstall(): void;
  /**
   * Returns `true` if the debugger has been installed.
   */
  static isInstalled(): boolean;
  /**
   * Returns `true` if a client is connected to the debugger. Since the
   * client does not maintain a continuous connection, this method cannot be
   * guaranteed to be accurate. It works by tracking the last time that a
   * client connected to the server, and returning `true` if the last
   * connection was in the near past.
   */
  static isClientConnected(): boolean;
  /**
   * If the debugger is running, the script identified by this resource is
   * loaded and added to the debugger. This allows breakpoints to be set on
   * the script even if it has not yet been run. If the debugger is not
   * installed, this method does nothing.
   */
  static preloadTopLevelScript(p0: string, p1: string): void;
  getHost(): string;
  getPort(): number;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_debugging_DefaultScriptDebugger = DefaultScriptDebugger;

/**
 * Dialog that scans for local debug servers, allowing one to be selected for
 * connection.
 */
declare class DiscoveryDialog {
  /**
   * Creates new form DiscoveryDialog
   */
  constructor(p0: JavaObject<"java.awt.Frame">);
  getSelectedServer(): JavaObject<"ca.cgjennings.apps.arkham.plugins.debugging.DiscoveryService.ServerInfo">;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_debugging_DiscoveryDialog = DiscoveryDialog;

/**
 * Searches for available debug servers.
 */
declare class DiscoveryService {
  /**
   * Create a new instance that will scan for servers running on the local
   * device.
   */
  constructor();
  /**
   * Create a new instance that will scan for servers on the specified hosts.
   * Note that testing remote hosts is typically much slower than testing
   * local hosts.
   */
  constructor(...p0: JavaObject<"java.net.InetAddress">[]);
  /**
   * Returns the hosts to be searched.
   */
  getHosts(): JavaObject<"java.net.InetAddress">[];
  /**
   * Sets an optional consumer that will be called for each discovered server
   * Note that the callback may be called from any thread. The callback set at
   * the start of any search will be used for the entire search.
   */
  setDiscoveryConsumer(p0: JavaObject<"java.util.function.Consumer">): void;
  /**
   * Returns the current consumer that will be called for each discovered
   * server as it is found.
   */
  getDiscoveryConsumer(): JavaObject<"java.util.function.Consumer">;
  setProgressListener(p0: JavaObject<"ca.cgjennings.algo.ProgressListener">): void;
  /**
   * Searches hosts for debug servers, returning information about each one
   * found.
   */
  search(): JavaObject<"java.util.List">;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_debugging_DiscoveryService = DiscoveryService;

/**
 * Used to package and unpackage tabular information to aid with debugging. If
 * you wish to add a new kind of table data that can be viewed with debuggers
 * that support this feature, you must implement a `TableGenerator` and
 * register it with `Tables`.
 */
declare class InfoTable {
  /**
   * Creates a new, empty table.
   */
  constructor();
  /**
   * Creates a new table by deserializing a previously serialized table.
   */
  constructor(p0: string[]);
  /**
   * Sets the column names used by this table. The columns can only be set
   * once.
   */
  setColumns(...p0: string[]): void;
  /**
   * Returns an array of the column names for this table.
   */
  getColumns(): string[];
  /**
   * Inserts a new section into the table data. A section is a row with only
   * one column.
   */
  section(p0: string): void;
  /**
   * Adds a new row of data to the table. One string is passed per column; if
   * the number of strings passed in is less than the number of columns,
   * additional empty columns will be appended to fill out the row. If too
   * many strings are passed in, the superfluous strings are ignored.
   */
  add(...p0: string[]): void;
  /**
   * Returns the table cell for the requested row and column.
   */
  ["get"](p0: number, p1: number): string;
  /**
   * Serializes this table's content by writing a string into a
   * `StringBuilder`. This prepares the table for transport to a
   * debugging client running in a separate process.
   */
  serialize(p0: JavaObject<"java.lang.StringBuilder">): void;
  /**
   * Install this table's data in a `JTable`, replacing the existing
   * table model.
   */
  install(p0: JavaObject<"javax.swing.JTable">): void;
  /**
   * Escapes the content of a cell string into the format used for
   * serialization. You do not typically call this directly; the table
   * implementation handles escaping and unescaping transparently.
   */
  static escape(p0: string): string;
  /**
   * Unescapes a previously escaped string from the format used for
   * serialization. You do not typically call this directly; the table
   * implementation handles escaping and unescaping transparently.
   */
  static unescape(p0: string): string;
  /**
   * Creates a dummy table that is filled in with an error message. This can
   * be used to generate a stand-in table when table generation fails.
   */
  static errorTable(p0: string, p1: JavaObject<"java.lang.Throwable">): InfoTable;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_debugging_InfoTable = InfoTable;

/**
 * This dialog is used to debug the debug server by sending raw commands to the
 * server and viewing the reply. It is started from the debugging client by
 * pressing Ctrl+R.
 */
declare class RawCommandDialog {
  /**
   * Creates a new raw command dialog.
   */
  constructor(p0: Client);
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_debugging_RawCommandDialog = RawCommandDialog;

/**
 * Controls whether script debugging is enabled. Also allows use of alternative
 * debugger implementations. Only one script debugging system may be in use at a
 * time. This class allows you to install/uninstall different implementations.
 * 
 * <p>
 * Debugger implementations must provide a class that implements the
 * `DebuggerInstaller` interface. This class acts as a controller for
 * their implementation: installing and uninstalling on demand and providing
 * high-level access to its features.
 * 
 * <p>
 * A default debugging engine is included that provides debugging services
 * through a {@linkplain DefaultScriptDebugger server} running within the main
 * application, paired with a separate {@linkplain Client client} application.
 * The initial installer implementation is based on this default implementation,
 * so the built-in debugging system can be started just by calling
 * `#install()`.
 */
declare class ScriptDebugging {
  /**
   * Sets the installer that is used to install a debugger. If a debugger is
   * currently installed, it will be uninstalled before switching installers.
   * A new debugger is not automatically installed.
   */
  static setInstaller(p0: JavaObject<"ca.cgjennings.apps.arkham.plugins.debugging.ScriptDebugging.DebuggerInstaller">): void;
  /**
   * Sets the installer used to install a debugger by its class name.
   */
  static setInstaller(p0: string): void;
  /**
   * Returns the current installer.
   */
  static getInstaller(): JavaObject<"ca.cgjennings.apps.arkham.plugins.debugging.ScriptDebugging.DebuggerInstaller">;
  /**
   * Install script debugging using the current installer.
   */
  static install(): void;
  /**
   * Uninstall script debugging using the current installer.
   */
  static uninstall(): void;
  /**
   * Returns `true` if a debugger is currently installed.
   */
  static isInstalled(): boolean;
  /**
   * This method can be called when a script has been discovered but has not
   * yet been run in order to make the debugger aware of the script. If
   * supported by the debugger, this allows breakpoints to be set on the
   * script before it is run the first time. This method locates the script
   * automatically; it can handle plug-in root file entries and class map
   * entries, as well as
   * <tt>useLibrary</tt> sources.
   */
  static preprocessScript(p0: string): void;
  /**
   * Set a break as soon as possible by calling the installer's
   * `DebuggerInstaller#setBreak()` method. If a debugger is not
   * installed, the current debugger will be installed first.
   */
  static setBreak(): void;
  /**
   * If debugging is installed, calls its `prepareToEnterContext`
   * method.
   */
  static prepareToEnterContext(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_debugging_ScriptDebugging = ScriptDebugging;

/**
 * This interface is implemented by classes that wish to provide a new kind of
 * tabular data to users of the debugging system. Generators are made known to
 * the debugging system by registering them with the `Tables` class.
 * 
 * <p>
 * <b>Note:</b> Tables are generated from a thread controlled by the debugger;
 * it must be safe to generate the table from this thread. Since the event
 * dispatch thread is often suspended during debugging, it is generally not a
 * good idea to create tables for data that can only be evaluated in the EDT, as
 * this may lead to a deadlock.
 */
declare interface TableGenerator {
  /**
   * Returns the user-friendly name of this table.
   */
  getTableName(): string;
  /**
   * Generates a current version of the table.
   */
  generateTable(): InfoTable;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_debugging_TableGenerator = TableGenerator;

/**
 * A registry of `TableGenerator` instances. By registering your own
 * generator, you can extend the list of data tables available from the
 * debugger.
 */
declare class Tables {
  /**
   * Register a table. If the table is already registered, this method has no
   * effect. If a table with the same name is already registered, then a new
   * unique name will be synthesized for the table based on the conflicting
   * name.
   */
  static register(p0: TableGenerator): string;
  /**
   * Removes a generator from the registry. There is no effect if the
   * generator is not registered.
   */
  static unregister(p0: TableGenerator): void;
  /**
   * Returns an array of the names of the registered generators.
   */
  static getTableNames(): string[];
  /**
   * Returns the generator with the given `name`, or `null` if
   * there is no such generator.
   */
  static getGenerator(p0: string): TableGenerator;
  /**
   * Returns a table generator using the generator with the given
   * `name`, or `null`.
   */
  static generate(p0: string): InfoTable;
  /**
   * Standard table of root settings.
   */
  static readonly SETTINGS: TableGenerator;
  /**
   * Standard table of games and expansions.
   */
  static readonly GAMES: TableGenerator;
  /**
   * Standard table of platform-specific information.
   */
  static readonly PLATFORM: TableGenerator;
  /**
   * Standard table of memory management details.
   */
  static readonly MEMORY: TableGenerator;
  /**
   * Standard table of thread states.
   */
  static readonly THREADS: TableGenerator;
  /**
   * Standard table of virtual machine information.
   */
  static readonly JVM: TableGenerator;
  /**
   * Standard table of font information.
   */
  static readonly FONTS: TableGenerator;
  static readonly CACHES: TableGenerator;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_debugging_Tables = Tables;

