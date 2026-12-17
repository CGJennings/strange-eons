// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * A standard plug-in wizard page that allows the user to choose whether a
 * plug-in will use script code or compiled classes.
 */
declare class CodeFormatPage {
  /**
   * Creates new page for selecting the code format for a plug-in.
   */
  constructor();
  /**
   * Returns `true` if compiler support was detected.
   */
  isCompilerAvailable(): boolean;
  /**
   * Sets whether the compiled plug-in option (if `true`) or scripted
   * option (if `false`, the default).
   */
  setCompiledFormatSelected(p0: boolean): void;
  /**
   * Returns `true` if the compiled code option has been selected, or
   * `false` if the script code option is selected.
   */
  isCompiledFormatSelected(): boolean;
}
declare type JavaType_resources_projects_pluginwizard_CodeFormatPage = CodeFormatPage;

/**
 * An enumeration of the different kinds of pluggable content, including themes
 * and libraries (which are stored and loaded like true plug-ins).
 */
declare class ContentType {
  static values(): ContentType[];
  static valueOf(p0: string): ContentType;
  /**
   * An ACTIVATED plug-in.
   */
  static readonly ACTIVATED: ContentType;
  /**
   * An INJECTED plug-in.
   */
  static readonly INJECTED: ContentType;
  /**
   * An EXTENSION plug-in.
   */
  static readonly EXTENSION: ContentType;
  /**
   * A {@linkplain Theme theme}.
   */
  static readonly THEME: ContentType;
  /**
   * A library bundle.
   */
  static readonly LIBRARY: ContentType;
  /**
   * Returns a small icon that represents the plug-in type.
   */
  getIcon(): JavaObject<"javax.swing.Icon">;
  /**
   * Returns the file name extension, including initial dot, used by plug-in
   * bundles that store plug-ins of this type.
   */
  getBundleFileExtension(): string;
  /**
   * Returns a localized description of the role played by this plug-in type.
   */
  getDescription(): string;
  /**
   * Returns a localized name for this kind of plug-in.
   */
  toString(): string;
}
declare type JavaType_resources_projects_pluginwizard_ContentType = ContentType;

/**
 * A standard plug-in wizard page that allows the user to choose a kind of
 * plug-in to create. This allows the user to select from the basic plug-in
 * types (`ACTIVATED`, `INJECTED`, or `EXTENSION`), and,
 * optionally, a theme or library.
 */
declare class ContentTypePage {
  /**
   * Creates new plug-in type selection page that allows selection from the
   * specified types.
   */
  constructor(p0: JavaObject<"java.util.EnumSet">, p1: JavaObject<"ca.cgjennings.ui.wizard.WizardModel">);
  /**
   * Creates new plug-in type selection page that includes the basic plug-in
   * types and may optionally include themes and libraries.
   */
  constructor(p0: boolean, p1: boolean, p2: JavaObject<"ca.cgjennings.ui.wizard.WizardModel">);
  /**
   * Returns the selected plug-in content type.
   */
  getSelectedContentType(): ContentType;
  /**
   * Changes the type of plug-in content that is selected.
   */
  setSelectedContentType(p0: ContentType): void;
}
declare type JavaType_resources_projects_pluginwizard_ContentTypePage = ContentTypePage;

/**
 * Utility functions for creating new wizard kits.
 */
declare class KitUtilities {
  /**
   * Creates one or more subfolders in a task folder. If path is `null`,
   * then this will create the plug-in's base location, the location
   * identified by the "Location" field of `NamePage`. Typically, this
   * is something like resources/myplugin. If path is non-null, then it will
   * create a subfolder (using path as the name) within the base location. If
   * path contains one or more slashes (/), then the entire path will be
   * created. For example, "fonts/body" would create a fonts folder in the
   * base location, and a body folder within the fonts folder.
   * 
   * <p>
   * If the name page np is `null`, then the task folder is used as the
   * base location.
   * 
   * <p>
   * If a folder that would have been created by this method already exists,
   * the creation of that folder is skipped without causing an exception.
   */
  static makeTaskFolders(p0: JavaObject<"ca.cgjennings.apps.arkham.project.Task">, p1: NamePage, p2: string): void;
  /**
   * Returns the text of a template file stored in
   * resources/projects/pluginwizard.
   */
  static getTemplateText(p0: string): string;
  /**
   * Sets conditional variables in a template processor based on the plug-in
   * type. The conditional variables are isActivated, isInjected, isExtension,
   * isLibrary, and isTheme.
   */
  static setPluginTypeConditionals(p0: JavaObject<"ca.cgjennings.text.SETemplateProcessor">, p1: ContentType): void;
  /**
   * Sets the file name used for a task's plug-in bundle when the Make Bundle
   * action is applied to it.
   */
  static setBundleName(p0: JavaObject<"ca.cgjennings.apps.arkham.project.Task">, p1: string): void;
  /**
   * Sets the file name used for a task's plug-in bundle when the Make Bundle
   * action is applied to it. This method uses the file name supplied by the
   * user on a `NamePage`.
   */
  static setBundleName(p0: JavaObject<"ca.cgjennings.apps.arkham.project.Task">, p1: NamePage): void;
  /**
   * Returns a File object for a file within a plug-in within the given task
   * folder. If the name page is non-`null`, then the base location
   * given on that page will be the parent of the file. Otherwise, the task
   * folder will be the parent of the file. The path argument specifies a path
   * relative to this parent and ending in the file of interest.
   */
  static getFile(p0: JavaObject<"ca.cgjennings.apps.arkham.project.Task">, p1: NamePage, p2: string): JavaObject<"java.io.File">;
  /**
   * Returns the path to a resource file in the plug-in, taking into account
   * the base location set on a `NamePage`.
   */
  static getResourcePath(p0: NamePage, p1: string): string;
}
declare type JavaType_resources_projects_pluginwizard_KitUtilities = KitUtilities;

/**
 * A standard page for gathering a plug-in's name, description, icon, file
 * names, and location in a plug-in wizard.
 */
declare class NamePage {
  /**
   * Creates new wizard dialog page for gathering basic information about a
   * plug-in.
   */
  constructor(p0: JavaObject<"ca.cgjennings.apps.arkham.project.Task">, p1: JavaObject<"ca.cgjennings.ui.wizard.WizardModel">);
  /**
   * Sets whether the plug-in described by the page will be compiled instead
   * of script-based.
   */
  setCompiledClassMode(p0: boolean): void;
  /**
   * Returns `true` if the dialog is set up to create a compiled class
   * plug-in instead of a script-based plug-in.
   */
  isCompiledClassMode(): boolean;
  /**
   * Updates the controls to represent a particular type of plug-in.
   * 
   * <p>
   * Setting the type to `LIBRARY` will hide the script/class name and
   * location fields since libraries do not include plug-in code. You can
   * still query the dialog for these values, but they will be useless.
   */
  setPluginType(p0: ContentType): void;
  /**
   * Returns the type of plug-in that the dialog is formatted for.
   */
  getPluginType(): ContentType;
  /**
   * Sets the name of the plug-in, theme, or library. Changing the plug-in
   * name will set default values for the script/class name and bundle file
   * name, so if you wish to set these also you should do so after setting
   * name.
   */
  setPluginName(p0: string): void;
  /**
   * Returns the name of the plug-in, theme, or library.
   */
  getPluginName(): string;
  /**
   * Sets the description of the plug-in, theme, or library.
   */
  setPluginDescription(p0: string): void;
  /**
   * Returns the description of the plug-in, theme, or library.
   */
  getPluginDescription(): string;
  /**
   * Sets the image to use as the representative image for the plug-in, theme,
   * or library.
   */
  setPluginIconImage(p0: JavaObject<"java.awt.image.BufferedImage">): void;
  /**
   * Returns the selected representative image, or `null` if no image is
   * set.
   */
  getPluginIconImage(): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Writes the selected representative image as a PNG image file to the
   * specified destination. If no image is selected, the method has no effect.
   */
  writePluginIcon(p0: JavaObject<"java.io.File">): void;
  /**
   * Sets the name of the plug-in bundle file. The file name should not
   * include an extension.
   */
  setBundleFileName(p0: string): void;
  /**
   * Returns the file name for the plug-in bundle, without an extension.
   */
  getBundleFileName(): string;
  /**
   * Returns the file name extension for the plug-in bundle, including the
   * leading dot. The extension returned is the appropriate extension for the
   * current plug-in type.
   */
  getBundleFileNameExtension(): string;
  /**
   * Sets the script file name for a script-based plug-in. If the name
   * includes the .js extension, this is removed before copying the name into
   * the script name field.
   */
  setScriptFileName(p0: string): void;
  /**
   * Returns the script file name, including the .js extension.
   */
  getScriptFileName(): string;
  /**
   * Sets the class name for a compiled plug-in. If the name includes the
   * .java or .class extension, this is removed before copying the name into
   * the class name field.
   */
  setClassName(p0: string): void;
  /**
   * Returns the compiled class name, without any .java or .class extension.
   */
  getClassName(): string;
  /**
   * Returns the compiled class name, with the .java.
   */
  getClassFileName(): string;
  /**
   * Returns a default path to use as the plug-in location. The path will use
   * the value of the project's `Project.KEY_RESOURCE_ID` settings, if
   * available, to create the name of a default resources subfolder. (If this
   * setting is undefined, a default value is used that may be platform and/or
   * user specific.)
   */
  getDefaultPath(): string;
  /**
   * Sets the path or package name in the bundle where the plug-in files will
   * be stored. The path may be slash-separated or dot-separated; it will be
   * converted to slash-separated.
   */
  setPath(p0: string): void;
  /**
   * Returns the path where plug-in files should be stored. If you require a
   * Java package name, replace slashes in the returned path with dots.
   */
  getPath(): string;
  /**
   * Returns the location where plug-in files should be stored as a file. The
   * returned file will represent the current plug-in path relative to the
   * specified parent file. If the parent file is `null`, then the task
   * folder will be used if a non- `null` `Task` was provided to
   * the constructor.
   */
  getPathAsFile(p0: JavaObject<"java.io.File">): JavaObject<"java.io.File">;
  /**
   * Returns the path value as a resource identifier. (If you need this value
   * as a URL, prepend res:// to the start of the returned string.)
   * <p>
   * Example:<br>
   * `String imgCode = "ResourceKit.getImage( \"" + page.getPathAsResource() + "/myimage.png\" );"`
   */
  getPathAsResource(): string;
}
declare type JavaType_resources_projects_pluginwizard_NamePage = NamePage;

/**
 * A plug-in wizard kit that creates basic skeleton code for a plug-in.
 */
declare class SkeletonKit {
  /**
   * Creates a new plug-in wizard kit for creating basic plug-ins.
   */
  constructor();
  getName(): string;
  getDescription(): string;
  createModel(p0: JavaObject<"ca.cgjennings.apps.arkham.project.Task">): JavaObject<"ca.cgjennings.ui.wizard.WizardModel">;
  createTask(p0: JavaObject<"ca.cgjennings.ui.wizard.WizardModel">, p1: JavaObject<"ca.cgjennings.apps.arkham.project.Task">): void;
}
declare type JavaType_resources_projects_pluginwizard_SkeletonKit = SkeletonKit;

