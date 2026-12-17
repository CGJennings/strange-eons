// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * Category panel for the context-sensitive tool bar.
 */
declare class CatContextBar {
  /**
   * Creates new form CatLanguage
   */
  constructor();
  getTitle(): string;
  getIcon(): JavaObject<"javax.swing.Icon">;
  getPanel(): JavaObject<"javax.swing.JPanel">;
  loadSettings(): void;
  storeSettings(): void;
  isRestartRequired(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_prefs_CatContextBar = CatContextBar;

/**
 * Design support preferences category.
 */
declare class CatDesignSupport {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_prefs_CatDesignSupport = CatDesignSupport;

/**
 * Category panel for language-related settings and services.
 */
declare class CatLanguage {
  /**
   * Creates new form CatLanguage
   */
  constructor();
  getTitle(): string;
  getIcon(): JavaObject<"javax.swing.Icon">;
  getPanel(): JavaObject<"javax.swing.JPanel">;
  loadSettings(): void;
  storeSettings(): void;
  isRestartRequired(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_prefs_CatLanguage = CatLanguage;

/**
 * Preference category for managing reserved cloud fonts.
 */
declare class CatReservedCloudFonts {
  /**
   * Creates new form CatReservedCloudFonts
   */
  constructor();
  getTitle(): string;
  getIcon(): JavaObject<"javax.swing.Icon">;
  getPanel(): JavaObject<"javax.swing.JPanel">;
  loadSettings(): void;
  storeSettings(): void;
  isRestartRequired(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_prefs_CatReservedCloudFonts = CatReservedCloudFonts;

/**
 * A preference category allows the user to manage a set of user preferences
 * linked to user settings. Commonly used controls can be added easily using the
 * provided methods, or you can add custom panels and override the appropriate
 * methods to manage loading and changing settings keys.
 */
declare class FillInPreferenceCategory {
  /**
   * Create a new preferences category that will use plain settings keys (that
   * is, the exact keys that are specified).
   */
  constructor(p0: string, p1: JavaObject<"java.awt.image.BufferedImage">);
  /**
   * Create a new preferences category that will use plain settings keys (that
   * is, the exact keys that are specified).
   */
  constructor(p0: string, p1: string);
  /**
   * Create a new preferences category that will use plain settings keys (that
   * is, the exact keys that are specified).
   */
  constructor(p0: string, p1: JavaObject<"javax.swing.Icon">);
  /**
   * Create a new preferences panel that will use decorated settings keys that
   * are unique to a given plug-in.
   */
  constructor(p0: JavaObject<"ca.cgjennings.apps.arkham.plugins.PluginContext">, p1: string, p2: JavaObject<"java.awt.image.BufferedImage">);
  /**
   * Create a new preferences panel that will use decorated settings keys that
   * are unique to a given plug-in.
   */
  constructor(p0: JavaObject<"ca.cgjennings.apps.arkham.plugins.PluginContext">, p1: string, p2: string);
  /**
   * Create a new preferences panel that will use decorated settings keys that
   * are unique to a given plug-in.
   */
  constructor(p0: JavaObject<"ca.cgjennings.apps.arkham.plugins.PluginContext">, p1: string, p2: JavaObject<"javax.swing.Icon">);
  getTitle(): string;
  getIcon(): JavaObject<"javax.swing.Icon">;
  /**
   * Register a settings key. If the value of the key changes, the user will
   * be informed that they must restart Strange Eons for changes to take
   * effect.
   */
  addResetKey(p0: string): void;
  /**
   * A convenience method for adding multiple keys at once.
   */
  addResetKeys(...p0: string[]): void;
  /**
   * If the user applies the settings changes, this will be called after the
   * settings are updated to check if a restart is required. The base
   * implementation checks to see if any of the keys registered with
   * `#addResetKey` have changed value, and returns `true` if they
   * have.
   */
  isRestartRequired(): boolean;
  /**
   * This method is called when the preferences dialog is about to be
   * displayed in order to initialize the controls with the current settings.
   * The base class will initialize any of the standard controls that have
   * been added with a non-`null` key. It also records the initial value
   * of any reset keys that have been added so that they can be compared to
   * their new value later on to determine if a reset is required. Subclasses
   * may override this to handle loading of custom controls.
   */
  loadSettings(): void;
  /**
   * This method is called when the user accepts the changes in the
   * preferences dialog. It updates the settings values with the new values
   * set in the category panel. The base class implementation handles
   * processing of any built-in controls that were added.
   */
  storeSettings(): void;
  /**
   * Returns the settings instance used by this category to
   * {@linkplain #loadSettings() load} and {@linkplain #storeSettings() store}
   * settings.
   */
  getSettings(): JavaObject<"resources.Settings">;
  /**
   * Adds a heading label to the panel.
   */
  heading(p0: string): JavaObject<"javax.swing.JLabel">;
  /**
   * Adds a subheading label to the panel.
   */
  subheading(p0: string): JavaObject<"javax.swing.JLabel">;
  /**
   * Adds a plain label to the panel.
   */
  label(p0: string): JavaObject<"javax.swing.JLabel">;
  /**
   * Adds a small note label to the panel.
   */
  note(p0: string): JavaObject<"javax.swing.JLabel">;
  /**
   * Adds a pop-up tip with the specified text to the panel.
   */
  tip(p0: string): JavaObject<"ca.cgjennings.ui.JTip">;
  /**
   * Adds a checkbox at the current indent level that is mapped to key. If
   * invert is `true`, then the box will be checked when the setting is
   * false instead of true.
   */
  addCheckBox(p0: string, p1: string, p2: boolean): JavaObject<"ca.cgjennings.apps.arkham.diy.SBCheckBox">;
  /**
   * Adds a dropdown menu button at the current indent level that is mapped to
   * key.
   */
  addDropDown(p0: string, p1: string[], p2: string[]): JavaObject<"ca.cgjennings.apps.arkham.diy.SBDropDown">;
  /**
   * Adds a ranged integer control at the current indent level that is mapped
   * to key.
   */
  addRange(p0: string, p1: string, p2: number, p3: number, p4: number): JavaObject<"ca.cgjennings.apps.arkham.diy.SBIntSpinner">;
  /**
   * Adds a text field with an optional label.
   */
  addField(p0: string, p1: string, p2: number): JavaObject<"javax.swing.JTextField">;
  /**
   * Adds a button to the panel that will call the supplied action listener
   * when pressed.
   */
  addButton(p0: string, p1: JavaObject<"java.awt.event.ActionListener">): JavaObject<"javax.swing.JButton">;
  /**
   * Starts a new button group. Any radio buttons that are added are
   * automatically placed in the last-started group. Only one button in a
   * given group can be selected at any one time.
   */
  startNewButtonGroup(): void;
  /**
   * Adds a new radio button that will be a member of the current button
   * group.
   */
  addRadioButton(p0: string, p1: JavaObject<"java.awt.event.ActionListener">): JavaObject<"javax.swing.JRadioButton">;
  /**
   * Adds any setting backed control, mapped to key.
   */
  add(p0: string, p1: JavaObject<"ca.cgjennings.apps.arkham.diy.SettingBackedControl">): JavaObject<"ca.cgjennings.apps.arkham.diy.SettingBackedControl">;
  /**
   * Adds a custom control that will be managed by the caller. It is up to the
   * subclass to map preference settings to and from the control.
   */
  addUnmanagedControl(p0: JavaObject<"javax.swing.JComponent">): JavaObject<"javax.swing.JComponent">;
  /**
   * Adds a help icon that links to a help page. If the help page looks like a
   * `http[s]` URL, the button will link to that page. Otherwise it is
   * assumed to the base name of documentation page.
   */
  addHelp(p0: string, p1: string): void;
  addHelp(p0: string, p1: string, p2: boolean): void;
  /**
   * Adds an icon that displays pop-up help text when hovered over.
   */
  addTip(p0: string): void;
  /**
   * Causes the next control to be added to be placed on the same line as the
   * previous control, instead of on a new line.
   */
  join(): void;
  /**
   * Indent subsequent controls one additional level. Indentation is reset
   * automatically when a heading or subheading is added.
   */
  indent(): void;
  /**
   * Reduce indentation of subsequent controls one level.
   */
  unindent(): void;
  getPanel(): JavaObject<"javax.swing.JPanel">;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_prefs_FillInPreferenceCategory = FillInPreferenceCategory;

declare class LanguageCodeDescriptor {
  constructor(p0: JavaObject<"java.util.Locale">);
  static getLocaleDescription(p0: JavaObject<"java.util.Locale">): string;
  static getLocaleDescription(p0: JavaObject<"java.util.Locale">, p1: JavaObject<"java.util.Locale">): string;
  getCode(): string;
  getLocale(): JavaObject<"java.util.Locale">;
  getIcon(): JavaObject<"javax.swing.Icon">;
  isDisabled(): boolean;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_prefs_LanguageCodeDescriptor = LanguageCodeDescriptor;

/**
 * A preference category allows the user to manage a related set of user
 * preferences.
 */
declare interface PreferenceCategory {
  /**
   * Returns the localized name of this preference category.
   */
  getTitle(): string;
  /**
   * Returns the icon used to represent this category visually. The returned
   * icon should be 48x48 pixels in size. If `null` is returned, a
   * default icon will be used.
   */
  getIcon(): JavaObject<"javax.swing.Icon">;
  /**
   * Returns the panel of controls that allows the user to edit the settings
   * for this category. The returned panel should match the design of standard
   * panels, such as the use of a white background and gold headings.
   */
  getPanel(): JavaObject<"javax.swing.JPanel">;
  /**
   * This method is called when the preferences dialog is about to be
   * displayed so that the category's controls can be initialized from the
   * current user settings.
   */
  loadSettings(): void;
  /**
   * This method is called when the user accepts the changes in the
   * preferences dialog. It should update the settings values based on the
   * current value of the controls in the panel.
   */
  storeSettings(): void;
  /**
   * This method is called after `#storeSettings()` when the user
   * accepts the changes in the preferences dialog. It should return
   * `true` if and only if the user has changed a preference in such a
   * way that the change cannot take effect until the application is
   * restarted.
   */
  isRestartRequired(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_prefs_PreferenceCategory = PreferenceCategory;

/**
 * The dialog that displays registered preference categories.
 */
declare class Preferences {
  /**
   * Creates new form Preferences
   */
  constructor();
  /**
   * Sets the selected category in this preferences dialog.
   */
  setSelectedCategory(p0: PreferenceCategory): void;
  /**
   * Selects the a preference category by title. If no category matches the
   * provided title, the selection will not change.
   */
  setSelectedCategory(p0: string): void;
  /**
   * Returns the currently selected category in this preferences dialog.
   */
  getSelectedCategory(): PreferenceCategory;
  /**
   * Scroll the currently displayed category to display a particular section.
   * The desired section is identified by specifying the label text of labels
   * at its top and bottom. If the top label is `null`, then the top of
   * the category is used. If the bottom label is `null`, then the
   * bottom of the category is used. If either label cannot be found in the
   * category, it is treated as `null` (although a warning will be
   * logged to the console). If the section is too long to fit within the
   * category view without scrolling, the dialog will scroll to the top of the
   * top section.
   */
  scrollToCategorySection(p0: string, p1: string): void;
  handleOKAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  handleCancelAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  static registerCategory(p0: PreferenceCategory): void;
  static unregisterCategory(p0: PreferenceCategory): void;
  /**
   * Adds a listener that will be updated when the user changes the
   * application preferences.
   */
  static addPreferenceUpdateListener(p0: PreferenceUpdateListener): void;
  /**
   * Stops a listener from being updated when the user changes the application
   * preferences.
   */
  static removePreferenceUpdateListener(p0: PreferenceUpdateListener): void;
  /**
   * Informs all registered listeners that the user has changed their
   * preference settings.
   */
  static firePreferenceUpdate(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_prefs_Preferences = Preferences;

/**
 * A listener that is notified when the user changes preferences in the
 * `Preferences` dialog. To register a listener, see
 * `Preferences#addPreferenceUpdateListener`.
 */
declare interface PreferenceUpdateListener {
  preferencesUpdated(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_prefs_PreferenceUpdateListener = PreferenceUpdateListener;

/**
 * Creates a slider that implements the `SettingBackedControl` interface
 * and follows the layout of sliders that appear in the standard preference
 * categories.
 */
declare class SBSliderKit {
  /**
   * Creates a setting backed slider for use in a `PreferenceCategory`.
   */
  constructor(p0: number, p1: number, p2: number, p3: number, p4: string, p5: string, p6: boolean);
  /**
   * Called to let the subclass update the label beneath the slider that
   * describes its current value.
   */
  updateSliderValue(p0: number): string;
  /**
   * Called to convert a setting value into the initial slider state.
   * Subclasses may need to override this to map the setting's number system
   * to the slider's.
   */
  fromSetting(p0: string): void;
  toSetting(): string;
  getSlider(): JavaObject<"javax.swing.JSlider">;
  lhsLabel: JavaObject<"javax.swing.JLabel">;
  rhsLabel: JavaObject<"javax.swing.JLabel">;
  slider: JavaObject<"javax.swing.JSlider">;
  updateLabel: JavaObject<"javax.swing.JLabel">;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_prefs_SBSliderKit = SBSliderKit;

