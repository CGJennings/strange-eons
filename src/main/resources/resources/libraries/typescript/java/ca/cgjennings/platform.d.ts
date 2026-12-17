// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * This interface is used by `PlatformSupport` to handle OK and Cancel
 * button `ActionEvent`s for swappable dialogs. An `AgnosticDialog`
 * can have the content and functionality of its "OK" and "Cancel" buttons
 * switched so that it looks correct on platforms that order them differently.
 * The term "dialog" is meant in a general sense. No particular implementing
 * class is assumed.
 * <p>
 * This interface allows the designer to write the appropriate code for handling
 * "OK" (commit) and "Cancel" actions independently of the physical button they
 * are attached to. `PlatformSupport#makeAgnosticDialog` will add
 * listeners so that presses on these buttons are routed to the appropriate
 * method below regardless of button order.
 * <p>
 * For a greater degree of control, you can leave the implementation of these
 * methods empty and use the return result of `makeAgnosticDialog` to
 * perform whatever customization is required. In this case, implementing the
 * interface simply serves as a marker that a given class has been modified to
 * be agnostic. For control over how the contents of the two buttons are
 * swapped, implement `QueriedAgnosticDialog` instead.
 * <p>
 * Almost all existing dialogs can be converted to be agnostic with a minimum of
 * effort. The following steps are usually all that is required:
 * <ol>
 * <li> Add an `implements AgnosticDialog` to the root container class for
 * the dialog (usually a `JDialog` subclass).
 * <li> Add empty implementations for `handleOKAction` and
 * `handleCancelAction`.
 * <li> Move the existing `ActionEvent` listener code for the OK and
 * Cancel buttons to the above methods.
 * <li> Delete the original listeners and listener registration code (if using a
 * GUI designer, delete the event bindings in the designer).
 * <li> Add a call to
 * `PlatformSupport.makeAgnosticDialog( this, okBtn, cancelBtn )` (or one
 * of its variants) after the components are initialized but before they are
 * shown. This will usually be in the constructor.
 * </ol>
 * <p>
 * A typical use would look like this:<br>
 */
declare interface AgnosticDialog {
  /**
   * Performs whatever action is required when the OK button is pressed.
   * Called when the (possibly swapped) OK button generates an ActionEvent.
   */
  handleOKAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  /**
   * Performs whatever action is required when the Cancel button is pressed.
   * Called when the (possibly swapped) OK button generates an ActionEvent.
   */
  handleCancelAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
}
declare type JavaType_ca_cgjennings_platform_AgnosticDialog = AgnosticDialog;

/**
 * A "dark mode" detector for common platforms. Modern desktops often support
 * selecting a dark theme that inverts the typical dark-text-on-light-background
 * form. This class can detect whether such a style is active on a number of
 * common platforms. If it cannot definitively establish that dark mode is
 * active, it will report that it is <strong>not</strong> active.
 */
declare class DarkModeDetector {
  /**
   * Creates a new detector instance. The value of `#isDetected()` is
   * not accurate until `#detect()` has been called.
   */
  constructor();
  /**
   * Detects whether dark mode is active.
   */
  detect(): boolean;
  /**
   * Returns the result of the most recent detection. If no detection has been
   * performed, returns false.
   */
  isDetected(): boolean;
}
declare type JavaType_ca_cgjennings_platform_DarkModeDetector = DarkModeDetector;

/**
 * This utility class implements essentially the same functionality as the
 * `java.awt.Desktop` API, with the following differences:
 * <ol>
 * <li> Its methods are static; there is no need to call a
 * `java.awt.Desktop#getDesktop()`-type method to use it.
 * <li> When a method is not supported, it simply does nothing instead of
 * throwing an exception. There are public constants available to determine if
 * an operation is supported beforehand.
 * <li> The edit and print actions will fall back to the open action if they are
 * not supported but the open action is supported.
 * <li> You can optionally supply a UI component, in which case a wait cursor
 * will be set for a few seconds to provide feedback that the operation is in
 * progress.
 * <li> Additional desktop actions are available.
 * </ol>
 */
declare class DesktopIntegration {
  /**
   * Displays a Web page in the system browser.
   */
  static browse(p0: JavaObject<"java.net.URI">): void;
  /**
   * Displays a Web page in the system browser.
   */
  static browse(p0: JavaObject<"java.net.URI">, p1: JavaObject<"java.awt.Component">): void;
  /**
   * Displays a Web page in the system browser. This is a convenience that
   * accepts a URL object.
   */
  static browse(p0: JavaObject<"java.net.URL">): void;
  /**
   * Displays a Web page in the system browser. This is a convenience that
   * accepts a URL string.
   */
  static browse(p0: string): void;
  /**
   * This is `true` if the `#browse` method is supported.
   */
  static readonly BROWSE_SUPPORTED: boolean;
  /**
   * Opens the default mail application to send an email based on the
   * specified `mailto` URI. If the URI is `null`, opens the mail
   * application to compose an email, but does not specify any details of the
   * email.
   */
  static mail(p0: JavaObject<"java.net.URI">): void;
  /**
   * Opens the default mail application to send an email based on the
   * specified `mailto` URI. If the URI is `null`, opens the mail
   * application to compose an email, but does not specify any details of the
   * email.
   */
  static mail(p0: JavaObject<"java.net.URI">, p1: JavaObject<"java.awt.Component">): void;
  /**
   * This is `true` if the `#mail` method is supported.
   */
  static readonly MAIL_SUPPORTED: boolean;
  /**
   * Opens the specified file using the default application on this system.
   */
  static open(p0: JavaObject<"java.io.File">): void;
  /**
   * Opens the specified file using the default application on this system.
   */
  static open(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.awt.Component">): void;
  /**
   * This is `true` if the `#open` method is supported.
   */
  static readonly OPEN_SUPPORTED: boolean;
  /**
   * Opens the specified file for editing using the default application on
   * this system. On some platforms it may be possible to register different
   * applications for editing versus opening a file, in which case opening the
   * file would typically open some kind of preview application.
   * 
   * <p>
   * If the underlying system does not support this feature, it will be
   * `#open`ed instead.
   */
  static edit(p0: JavaObject<"java.io.File">): void;
  /**
   * Opens the specified file for editing using the default application on
   * this system. On some platforms it may be possible to register different
   * applications for editing versus opening a file, in which case opening the
   * file would typically open some kind of preview application.
   * 
   * <p>
   * If the underlying system does not support this feature, it will be
   * `#open`ed instead.
   */
  static edit(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.awt.Component">): void;
  /**
   * This is `true` if the `#open` method is supported.
   */
  static readonly EDIT_SUPPORTED: boolean;
  /**
   * Prints the specified file using the default application on this system.
   * 
   * <p>
   * If the underlying system does not support this feature, it will be
   * `#open`ed instead.
   */
  static print(p0: JavaObject<"java.io.File">): void;
  /**
   * Prints the specified file using the default application on this system.
   * 
   * <p>
   * If the underlying system does not support this feature, it will be
   * `#open`ed instead.
   */
  static print(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.awt.Component">): void;
  /**
   * This is `true` if the `#open` method is supported.
   */
  static readonly PRINT_SUPPORTED: boolean;
  /**
   * Shows a specified file's icon in the graphical system shell. If the file
   * is a directory, that directory is displayed using the graphical shell
   * (e.g., Explorer, Finder). If it is a file, then the parent directory is
   * displayed using the shell. If supported by the host platform, the file
   * will also be selected if possible. If there is an error such that the
   * folder cannot be shown, this method returns `false`.
   */
  static showInShell(p0: JavaObject<"java.io.File">): boolean;
  /**
   * Shows a specified file's icon in the graphical system shell. If the file
   * is a directory, that directory is displayed using the graphical shell
   * (e.g., Explorer, Finder). If it is a file, then the parent directory is
   * displayed using the shell. If supported by the host platform, the file
   * will also be selected if possible. If there is an error such that the
   * folder cannot be shown, this method returns `false`.
   */
  static showInShell(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.awt.Component">): boolean;
  /**
   * This is `true` if the `#showInShell` method is supported.
   */
  static readonly SHOW_IN_SHELL_SUPPORTED: boolean;
}
declare type JavaType_ca_cgjennings_platform_DesktopIntegration = DesktopIntegration;

/**
 * Proxy class that reflectively installs handlers through Apple's
 * `com.apple.eawt.Application` class. Adapted from Apple's OSXAdapter,
 * which allows redistribution and modification.
 */
declare class OSXAdapter {
  /**
   * Pass this method an Object and Method equipped to perform application
   * shutdown logic. The method passed should return a boolean stating whether
   * or not the quit should occur.
   */
  static setQuitHandler(p0: JavaObject<"java.lang.Object">, p1: JavaObject<"java.lang.reflect.Method">): void;
  /**
   * Pass this method an Object and Method equipped to display application
   * info. They will be called when the About menu item is selected from the
   * application menu.
   */
  static setAboutHandler(p0: JavaObject<"java.lang.Object">, p1: JavaObject<"java.lang.reflect.Method">): void;
  /**
   * Pass this method an Object and a Method equipped to display application
   * options. They will be called when the Preferences menu item is selected
   * from the application menu.
   */
  static setPreferencesHandler(p0: JavaObject<"java.lang.Object">, p1: JavaObject<"java.lang.reflect.Method">): void;
  /**
   * Pass this method an Object and a Method equipped to handle document
   * events from the Finder Documents are registered with the Finder via the
   * CFBundleDocumentTypes dictionary in the application bundle's Info.plist.
   */
  static setFileHandler(p0: JavaObject<"java.lang.Object">, p1: JavaObject<"java.lang.reflect.Method">): void;
  static setHandler(p0: OSXAdapter): void;
  callTarget(p0: JavaObject<"java.lang.Object">): boolean;
  invoke(p0: JavaObject<"java.lang.Object">, p1: JavaObject<"java.lang.reflect.Method">, p2: JavaObject<"java.lang.Object">[]): JavaObject<"java.lang.Object">;
}
declare type JavaType_ca_cgjennings_platform_OSXAdapter = OSXAdapter;

/**
 * Basic platform-specific file system operations.
 */
declare class PlatformFileSystem {
  /**
   * Sets the hidden attribute of a file. Has no effect if the file does not
   * exist or the platform is not Windows-based. (On UNIX family platforms,
   * including OS X, a file is considered "hidden" if the file name starts
   * with a period character.)
   */
  static setHidden(p0: JavaObject<"java.io.File">, p1: boolean): boolean;
  /**
   * Attempts to modify the permissions on a file so that the current user can
   * read the file, and list contents if the file is a directory.
   */
  static makeReadableByUser(p0: JavaObject<"java.io.File">): boolean;
  /**
   * Attempts to modify the permissions on a file so that the current user can
   * read and write to the file, and list contents if the file is a directory.
   */
  static makeWritableByUser(p0: JavaObject<"java.io.File">): boolean;
}
declare type JavaType_ca_cgjennings_platform_PlatformFileSystem = PlatformFileSystem;

/**
 * This utility class provides methods that help integrate an application into
 * the native operating system more cleanly. It is pure Java code.
 */
declare class PlatformSupport {
  /**
   * A convenience method for `makeAgnosticDialog( dialog, true,
   * designedOK, designedCancel )`, which assumes that the dialog buttons are
   * in "Windows order" (OK on the left, Cancel on the right).
   */
  static makeAgnosticDialog(p0: AgnosticDialog, p1: JavaObject<"javax.swing.JButton">, p2: JavaObject<"javax.swing.JButton">): JavaObject<"javax.swing.JButton">;
  /**
   * Initialize an `AgnosticDialog` by swapping the OK and Cancel
   * buttons, if appropriate, and attaching action listeners to the
   * `AgnosticDialog#handleOKAction` and
   * `AgnosticDialog#handleCancelAction` methods.
   * <p>
   * This method should generally be applied during the window's construction,
   * before it is first made visible.
   * <p>
   * By default, this method will automatically swap the text, icon, mnemonic,
   * displayed mnemonic index, and default button status of the two buttons if
   * they need to be swapped. No other properties are changed. For complete
   * control over the actions taken when a swap occurs, implement
   * `QueriedAgnosticDialog` instead. This is a subinterface of
   * `AgnosticDialog`.
   * <p>
   * <b>Notes:</b>
   * <ol>
   * <li>You must ensure that this method is only called once for a given
   * `AgnosticDialog` during its lifetime, or the button order will be
   * inconsistent and the action events will be called multiple times.
   * <li>Although referred to in the general sense as the "OK" button, the
   * text of this button should name the specific action it will perform.
   * </ol>
   */
  static makeAgnosticDialog(p0: AgnosticDialog, p1: boolean, p2: JavaObject<"javax.swing.JButton">, p3: JavaObject<"javax.swing.JButton">): JavaObject<"javax.swing.JButton">;
  /**
   * Return the button that will be (or is) the OK button in an agnostic
   * dialog. This can be called before or after `#makeAgnosticDialog`.
   */
  static getAgnosticOK(p0: boolean, p1: JavaObject<"javax.swing.JButton">, p2: JavaObject<"javax.swing.JButton">): JavaObject<"javax.swing.JButton">;
  /**
   * Return the button that will be (or is) the Cancel button in an agnostic
   * dialog. This can be called before or after `#makeAgnosticDialog`.
   */
  static getAgnosticCancel(p0: boolean, p1: JavaObject<"javax.swing.JButton">, p2: JavaObject<"javax.swing.JButton">): JavaObject<"javax.swing.JButton">;
  /**
   * Returns `true` if the OK button should be left (ahead) of the
   * Cancel button on this platform.
   */
  static isAgnosticOKInFirstPosition(): boolean;
  /**
   * Call this method before opening any Swing windows to install the native
   * look and feel. If they are available in the classpath, various
   * OS-specific optimizations and patches may also be installed.
   */
  static installNativeLookAndFeel(): void;
  /**
   * Parse a string to create a `KeyStroke` appropriate as an
   * accelerator for the native OS. The string must have the following syntax:
   * If typed, pressed or released is not specified, pressed is
   * assumed.
   * <p>
   * The special pseudo-modifier "menu" will be converted into the correct
   * menu accelerator key for the native platform. For example, "menu X" will
   * be treated as "ctrl X" on the Windows platform, but as "meta X" (which is
   * Command key + X) on Max OS X platform. Note that there is no way to
   * determine from the returned `KeyStroke` instance whether the "menu"
   * modifier was used or not.
   */
  static getKeyStroke(p0: string): JavaObject<"javax.swing.KeyStroke">;
  /**
   * True if the JVM is running on an Apple macOS operating system.
   */
  static readonly PLATFORM_IS_MAC: boolean;
  static readonly PLATFORM_IS_OSX: boolean;
  /**
   * True if the JVM is running on a Windows operating system.
   */
  static readonly PLATFORM_IS_WINDOWS: boolean;
  /**
   * True if running on a non-Windows, non-maxOS operating system. Typically
   * this means a Unix-like operating system such as Linux.
   */
  static readonly PLATFORM_IS_OTHER: boolean;
}
declare type JavaType_ca_cgjennings_platform_PlatformSupport = PlatformSupport;

/**
 * A dialog may implement this instead of `AgnosticDialog` to have more
 * control over how the OK and Cancel buttons are modified.
 */
declare interface QueriedAgnosticDialog {
  /**
   * Called to swap the buttons of this agnostic dialog. When this interface
   * is used, `PlatformSupport#makeAgnosticDialog` will not swap any of
   * the properties of the buttons itself. Instead, it will call this method
   * to allow this to perform the swap itself. `PlatformSupport` will
   * still register listeners for `AgnosticDialog#handleOKAction` and
   * `AgnosticDialog#handleCancelAction`.
   * <p>
   * This method will always be called, even if the buttons are not being
   * swapped from their reported order. This allows the implementer to simply
   * place all initialization code for the buttons in this method, if desired.
   */
  performAgnosticButtonSwap(p0: boolean, p1: JavaObject<"javax.swing.JButton">, p2: JavaObject<"javax.swing.JButton">): void;
}
declare type JavaType_ca_cgjennings_platform_QueriedAgnosticDialog = QueriedAgnosticDialog;

/**
 * A Shell executes commands as if from the command line for the purpose of
 * automating platform-specific tasks.
 */
declare class Shell {
  /**
   * Creates a new Shell for executing commands.
   */
  constructor();
  /**
   * Returns the working directory for executing commands.
   */
  directory(): JavaObject<"java.io.File">;
  /**
   * Changes the working directory that will be used to execute subsequent
   * commands.
   */
  directory(p0: JavaObject<"java.io.File">): void;
  /**
   * Pushes the current directory onto a stack for later recall.
   */
  pushDirectory(): void;
  /**
   * Sets the directory to the most recently pushed directory, removing it
   * from the directory stack.
   */
  popDirectory(): void;
  /**
   * Returns a modifiable map of the environment variables used to execute
   * commands.
   */
  environment(): JavaObject<"java.util.Map">;
  /**
   * Returns the current timeout value.
   */
  timeout(): number;
  /**
   * Sets a timeout for executing commands, in milliseconds. Any command that
   * does not complete within the timeout will be forcibly terminated. Setting
   * the timeout to 0 will disable timeouts.
   */
  timeout(p0: number): void;
  /**
   * Returns a copy of the last command that was started, or an empty array if
   * no commands have been executed yet.
   */
  lastCommand(): string[];
  /**
   * Executes a command. If non-`null`, the contents of `stdin`
   * will be used as the input stream for the command.
   */
  exec(p0: string[], p1: string): JavaObject<"ca.cgjennings.platform.Shell.Result">;
  /**
   * Executes a command. If non-`null`, the contents of `stdin`
   * will be used as the input stream for the command.
   */
  exec(p0: JavaObject<"java.util.List">, p1: string): JavaObject<"ca.cgjennings.platform.Shell.Result">;
  /**
   * Executes a command.
   */
  exec(p0: JavaObject<"java.util.List">): JavaObject<"ca.cgjennings.platform.Shell.Result">;
  /**
   * Executes a command as a superuser, if possible. If non-`null`, the
   * contents of `stdin` will be used as the input stream for the
   * command.
   */
  sudo(p0: string[], p1: string, p2: string): JavaObject<"ca.cgjennings.platform.Shell.Result">;
  /**
   * Executes a command as a superuser, if possible. If non-`null`, the
   * contents of `stdin` will be used as the input stream for the
   * command.
   */
  sudo(p0: JavaObject<"java.util.List">, p1: string, p2: string): JavaObject<"ca.cgjennings.platform.Shell.Result">;
  /**
   * Executes a command.
   */
  exec(...p0: string[]): JavaObject<"ca.cgjennings.platform.Shell.Result">;
  /**
   * Executes a command by parsing the specified string into a command name
   * and arguments using the built-in `CommandFormatter`.
   */
  pexec(p0: string, p1: string): JavaObject<"ca.cgjennings.platform.Shell.Result">;
  /**
   * Executes a command by parsing the specified string into a command name
   * and arguments using the built-in `CommandFormatter`.
   */
  pexec(p0: string): JavaObject<"ca.cgjennings.platform.Shell.Result">;
  /**
   * Executes a command by parsing the specified string into a command name
   * and arguments using the built-in `CommandFormatter`. The command is
   * executed as a superuser, if possible.
   */
  psudo(p0: string, p1: string, p2: string): JavaObject<"ca.cgjennings.platform.Shell.Result">;
  /**
   * Returns the command formatter that is used to parse commands. The command
   * formatter is used by `#pexec` and `#psudo` to split whole
   * command strings into command tokens. By modifying the formatter, you can
   * define custom variables to use during parsing.
   */
  commandFormatter(): JavaObject<"ca.cgjennings.util.CommandFormatter">;
}
declare type JavaType_ca_cgjennings_platform_Shell = Shell;

