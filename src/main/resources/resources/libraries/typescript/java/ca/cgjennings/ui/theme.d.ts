// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * Abstract base class for themed icons.
 */
declare class AbstractThemedIcon {
  constructor();
  disabled(): ThemedIcon;
  paintIcon(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"java.awt.Graphics">, p2: number, p3: number): void;
  getIconWidth(): number;
  getIconHeight(): number;
  toString(): string;
}
declare type JavaType_ca_cgjennings_ui_theme_AbstractThemedIcon = AbstractThemedIcon;

/**
 * This painter wraps another painter, buffering the wrapped painter so that it
 * only needs to be called when the width or height changes. This can
 * significantly increase painting speed if the wrapped painter is
 * computationally expensive. To use this class, simply pass the painter that
 * you wish to wrap to the constructor.
 */
declare class CachingPainter {
  /**
   * Cache painting calls for the specified painter, only using the wrapped
   * painter when the size of the paint area changes.
   */
  constructor(p0: JavaObject<"javax.swing.Painter">);
  /**
   * Using this constructor will create a cache image at a single standard
   * size, after which only that image will be used (resizing if necessary).
   * The wrapped painter will never be called again.
   */
  constructor(p0: JavaObject<"javax.swing.Painter">, p1: number, p2: number);
  /**
   * Inherits the contract of the overridden method.
   */
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"java.lang.Object">, p2: number, p3: number): void;
  /**
   * Invalidates any cached version of the paint area, so that the next call
   * to paint will have to be passed through to the wrapped painter. This has
   * no effect if the "paint once" constructor was used.
   */
  invalidate(): void;
  /**
   * Returns the wrapped painter that will be delegated to.
   */
  getWrappedPainter(): JavaObject<"javax.swing.Painter">;
}
declare type JavaType_ca_cgjennings_ui_theme_CachingPainter = CachingPainter;

/**
 * The Dagon theme is a built-in theme that is a dark mode verison of
 * `HydraTheme`. It features subtle grey-blue colours with greeen
 * and orange highlights and an octopus motif.
 */
declare class DagonTheme {
  constructor();
  getThemeName(): string;
  modifyManagerDefaults(p0: JavaObject<"javax.swing.UIDefaults">): void;
  modifyLookAndFeelDefaults(p0: JavaObject<"javax.swing.UIDefaults">): void;
  getThemeGroup(): string;
  isDark(): boolean;
}
declare type JavaType_ca_cgjennings_ui_theme_DagonTheme = DagonTheme;

/**
 * A dark version of `UltharTheme`.
 */
declare class DreamlandsTheme {
  constructor();
  isDark(): boolean;
}
declare type JavaType_ca_cgjennings_ui_theme_DreamlandsTheme = DreamlandsTheme;

/**
 * The Hydra theme is a built-in theme featuring blue highlights and an abstract
 * wave motif.
 */
declare class HydraTheme {
  constructor();
  getThemeName(): string;
  modifyManagerDefaults(p0: JavaObject<"javax.swing.UIDefaults">): void;
  modifyLookAndFeelDefaults(p0: JavaObject<"javax.swing.UIDefaults">): void;
  getThemeGroup(): string;
}
declare type JavaType_ca_cgjennings_ui_theme_HydraTheme = HydraTheme;

/**
 * An icon that represents a locale, language, or region.
 */
declare class LocaleIcon {
  constructor(p0: JavaObject<"resources.Language">);
  constructor(p0: JavaObject<"java.util.Locale">);
  constructor(p0: string, p1: string);
  paintIcon(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"java.awt.Graphics">, p2: number, p3: number): void;
  getIconWidth(): number;
  getIconHeight(): number;
  static main(p0: string[]): void;
}
declare type JavaType_ca_cgjennings_ui_theme_LocaleIcon = LocaleIcon;

/**
 * Icon that shows what a paint looks like by using it to fill a shape.
 */
declare class PaintSampleIcon {
  constructor(p0: JavaObject<"java.awt.Paint">);
  derive(p0: number, p1: number): PaintSampleIcon;
}
declare type JavaType_ca_cgjennings_ui_theme_PaintSampleIcon = PaintSampleIcon;

/**
 * A theme-aware palette of standard colours. The same standard set of
 * named colours is available with variations suitable for different contexts.
 * The colours are divided into subsets, first by brightness, then by opacity.
 * For example, you can request `Palette.get.dark.opaque.blue`.
 * 
 * <p>
 * The special subsets `foreground` and `background` will be either
 * light or dark depending on the theme. For example, if the theme is dark,
 * then asking for a background colour returns a dark colour, matching the
 * theme's dark background; asking for a foreground colour returns a light
 * colour (to contrast with the dark background).
 * 
 * <p>
 * The special colours `white` and `black` do not have light and
 * dark versions: these return white or black as requested.
 * The special colours `text` and `fill` return colours that can
 * be used for text and a solid background, respectively.
 */
declare class Palette {
  /**
   * Returns the number of base colours (red, orange, etc.). Each base
   * colour is available as either light or dark, and opaque or translucent.
   */
  static readonly NUM_COLORS: number;
  /**
   * The current palette.
   */
  static ["get"]: Palette;
  /**
   * The pastel subset of the palette. These are brighter and paler than
   * the light subset.
   */
  pastel: JavaObject<"ca.cgjennings.ui.theme.Palette.Subset">;
  /**
   * The light subset of the palette.
   */
  light: JavaObject<"ca.cgjennings.ui.theme.Palette.Subset">;
  /**
   * The dark subset of the palette.
   */
  dark: JavaObject<"ca.cgjennings.ui.theme.Palette.Subset">;
  /**
   * Either the light or dark subset, chosen to contrast with the background
   * based on the theme.
   */
  foreground: JavaObject<"ca.cgjennings.ui.theme.Palette.Subset">;
  /**
   * Either the light or dark subset, chosen to contrast with the foreground
   * based on the theme.
   */
  background: JavaObject<"ca.cgjennings.ui.theme.Palette.Subset">;
  /**
   * Returns either the light or dark palette subset, whichever will contrast best
   * with the specified background. If the component is null or its background
   * cannot be determined, a subset based on the theme is returned.
   */
  contrasting(p0: JavaObject<"java.awt.Component">): JavaObject<"ca.cgjennings.ui.theme.Palette.Subset">;
  /**
   * Returns either the light or dark palette subset, whichever will contrast best
   * with the specified colour. Any alpha component is ignored.
   */
  contrasting(p0: number): JavaObject<"ca.cgjennings.ui.theme.Palette.Subset">;
  /**
   * Returns either the light or dark palette subset, whichever will harmonize
   * best with the specified background.
   * This is simply the opposite of the subset returned by
   * `#contrasting(java.awt.Component)`.
   */
  harmonizing(p0: JavaObject<"java.awt.Component">): JavaObject<"ca.cgjennings.ui.theme.Palette.Subset">;
  /**
   * Returns either the light or dark palette subset, whichever will harmonize
   * best with the specified colour.
   * This is simply the opposite of the subset returned by
   * `#contrasting(int)`.
   */
  harmonizing(p0: number): JavaObject<"ca.cgjennings.ui.theme.Palette.Subset">;
  /**
   * Returns a new palette filled with default values.
   * When using the palette to render content, use the
   * {@linkplain #get current palette}.
   */
  static createDefaultPalette(): Palette;
  /**
   * Returns the colours of this palette as an image in which y-index is the
   * base colour and the x-index is the variant. The order of the variants
   * is as follows: opaque (light then dark), followed by translucent
   * (light then dark).
   */
  toImage(): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Creates a palette from an image. The image uses the same layout as
   * that of `#toImage()`. The image may be larger than necessary,
   * but an exception will be thrown if any colours are missing.
   */
  static fromImage(p0: JavaObject<"java.awt.image.BufferedImage">): Palette;
  /**
   * Inserts a chart of this palette's colours into the script console.
   */
  debugDump(): void;
}
declare type JavaType_ca_cgjennings_ui_theme_Palette = Palette;

/**
 * The plug-in test theme is a special built-in theme. It is selected
 * automatically when running in plug-in test mode, unless the plug-in being
 * tested is itself a theme. Visually, it is a brown-coloured variant of the
 * `HydraTheme`.
 */
declare class PluginTestTheme {
  constructor();
  getThemeName(): string;
  modifyManagerDefaults(p0: JavaObject<"javax.swing.UIDefaults">): void;
  modifyLookAndFeelDefaults(p0: JavaObject<"javax.swing.UIDefaults">): void;
  applyThemeToImage(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  applyThemeToColor(p0: JavaObject<"java.awt.Color">): JavaObject<"resources.Settings.Colour">;
}
declare type JavaType_ca_cgjennings_ui_theme_PluginTestTheme = PluginTestTheme;

/**
 * A painter that simply paints the entire surface with a `Color` or other
 * `Paint`.
 */
declare class SolidPainter {
  constructor(p0: JavaObject<"java.awt.Paint">);
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"java.lang.Object">, p2: number, p3: number): void;
}
declare type JavaType_ca_cgjennings_ui_theme_SolidPainter = SolidPainter;

/**
 * Icon that represents a task by adding the standard task background to
 * another icon.
 */
declare class TaskIcon {
  constructor(p0: ThemedIcon);
  constructor(p0: string);
}
declare type JavaType_ca_cgjennings_ui_theme_TaskIcon = TaskIcon;

/**
 * A fallback theme that uses the system look and feel. (This theme was
 * available in previous versions, but it was implemented virtually rather than
 * using a theme class.)
 */
declare class TchoTchoTheme {
  constructor();
  getThemeName(): string;
  modifyManagerDefaults(p0: JavaObject<"javax.swing.UIDefaults">): void;
  modifyLookAndFeelDefaults(p0: JavaObject<"javax.swing.UIDefaults">): void;
  getLookAndFeelClassName(): string;
  getThemeGroup(): string;
}
declare type JavaType_ca_cgjennings_ui_theme_TchoTchoTheme = TchoTchoTheme;

/**
 * A `Theme` encapsulates a UI design theme. Themes are applied while
 * installing a look and feel and given an opportunity to modify its design
 * parameters (typically by changing values in either the default or look and
 * feel `javax.swing.UIDefaults`).
 */
declare class Theme {
  constructor();
  /**
   * Returns the name of this theme, as it should be presented to the user.
   * Theme names are typically short, one or two words. A localized theme name
   * should use the UI locale (`Language#getInterfaceLocale()`).
   * 
   * <p>
   * The base class generates a name from the class name by removing "Theme"
   * from the end (if present) and inserting a space whenever an upper case
   * letter follows a lower case letter. So, for example, "TchoTchoTheme"
   * would become "Tcho Tcho".
   */
  getThemeName(): string;
  /**
   * An optional sentence (without final punctuation) that briefly describes
   * the theme. The base class returns `null` to indicate that no
   * description is provided.
   */
  getThemeDescription(): string;
  /**
   * Returns a string that names a group to which the theme belongs. Themes
   * that have the same group will be placed together in the list of
   * selectable themes. The base class returns the theme name. Themes that
   * complement each other, such as light and dark variants of the same theme,
   * should return the same group name. It is recommended to use the name of
   * the light theme as the group name for both.
   */
  getThemeGroup(): string;
  /**
   * Returns whether the theme is, on the whole, light-on-dark, similar to OS
   * "dark modes". The base class returns `false`.
   */
  isDark(): boolean;
  /**
   * Returns an icon for the theme. The base class attempts to find an image
   * in the same package as the theme's class, with the same name, but with a
   * file extension of either `".png"` or `".jp2"` (in that
   * order). Multiple versions of the image can be provided using
   * `"@Nx"` file name suffixes, as in `MyTheme.png`,
   * `MyTheme@2x.png`.
   */
  getThemeIcon(): ThemedIcon;
  /**
   * Returns the name of the theme, as given by `#getThemeName()`.
   */
  toString(): string;
  /**
   * Returns the first font family in a list of comma-separated font families
   * that is available on this system. If none of the families is available, a
   * standard sans-serif family is returned.
   */
  static findAvailableFontFamily(p0: string): string;
  /**
   * Given an array of font family names, returns the first font family that
   * is available on this system. If none of the font families in the array
   * are available, this method returns `Font.SANS_SERIF`.
   */
  static findAvailableFontFamily(p0: string[]): string;
  /**
   * Returns the look and feel class name. Subclasses may override this to use
   * a custom look and feel.
   */
  getLookAndFeelClassName(): string;
  /**
   * Returns an instance of the look and feel for the theme. If
   * `#getLookAndFeelClassName()` returns null, then the theme installer
   * will call this instead. The base class throws an
   * `UnsupportedOperationException`. If the class name is null and this
   * returns null, the app will refuse to start.
   */
  createLookAndFeelInstance(): JavaObject<"javax.swing.LookAndFeel">;
  /**
   * This method is called prior to instantiating the look and feel and allows
   * you to modify the UI manager's default properties.
   */
  modifyManagerDefaults(p0: JavaObject<"javax.swing.UIDefaults">): void;
  /**
   * This method is called after the look and feel has been instantiated but
   * before it has been installed and allows you to modify the look and feel's
   * default properties.
   */
  modifyLookAndFeelDefaults(p0: JavaObject<"javax.swing.UIDefaults">): void;
  /**
   * This method is called just before the look and feel is installed and just
   * after `#modifyLookAndFeelDefaults`. It allows you to make any final
   * changes to the look and feel before it is installed.
   * 
   * <p>
   * The base class implementation does nothing.
   */
  modifyLookAndFeel(p0: JavaObject<"javax.swing.LookAndFeel">): void;
  /**
   * Called just after the look and feel has been installed. This is the final
   * step of theme installation and provides the theme with a chance to clean
   * up any resources that are no longer required.
   * 
   * <p>
   * The base class implementation does nothing.
   */
  themeInstalled(): void;
  /**
   * Gives the theme the opportunity to modify a image to reflect the theme.
   * The base class returns `source` unmodified.
   * 
   * <p>
   * <strong>Important:</strong> Themes that wish to override this to modify
   * images must be sure to return a <em>copy</em> of the original image and
   * leave the `source` unmodified to avoid corrupting the image cache.
   */
  applyThemeToImage(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Gives the theme the opportunity to modify a colour to reflect the theme.
   * The base class returns the input without changes, other than ensuring
   * it is a `Colour`.
   */
  applyThemeToColor(p0: JavaObject<"java.awt.Color">): JavaObject<"resources.Settings.Colour">;
  /**
   * Gives the theme the opportunity to modify a colour to refelct the theme.
   * This is a convenience that passes the ARGB value through
   * `#applyThemeToColor(java.awt.Color)`.
   */
  applyThemeToColor(p0: number): JavaObject<"resources.Settings.Colour">;
  /**
   * Returns a URL for a file that describes this theme's preferred syntax
   * highlighting theme, or null to use a default.
   */
  getSyntaxThemeUrl(): JavaObject<"java.net.URL">;
  /**
   * A UI key that controls a boolean property that affects whether document
   * tabs should switch their orientation. Set if tabs look wrong for a given
   * L&F.
   */
  static readonly ALTERNATE_DOCUMENT_TAB_ORIENTATION: string;
  /**
   * A UI key that contains the `Border` used for headings and
   * subheadings. If `null`, a default algorithm is used to create a
   * suitably themed border. The font for headings is based on the font used
   * for titled borders, at a larger size. (If that font is not available, the
   * default font for labels is used.)
   */
  static readonly HEADING_BORDER: string;
  /**
   * A UI key that contains the `Color` used for the background of the
   * editor tabs.
   */
  static readonly EDITOR_TAB_BACKGROUND: string;
  /**
   * A UI key that contains the `Color` used for the background of
   * sidepanel title bars, like at the top of project views.
   */
  static readonly SIDEPANEL_TITLE_BACKGROUND: string;
  /**
   * A UI key that contains the `Color` used for the foreground of
   * sidepanel title bars, like at the top of project views.
   */
  static readonly SIDEPANEL_TITLE_FOREGROUND: string;
  /**
   * A UI key that contains the `Color` used for the border drawn around
   * fields that accept a file drop when files are dragged over them.
   */
  static readonly FILE_DROP_BORDER: string;
  /**
   * UI key for context bar background colour.
   */
  static readonly CONTEXT_BAR_BACKGROUND: string;
  /**
   * UI key for context bar foreground colour.
   */
  static readonly CONTEXT_BAR_FOREGROUND: string;
  /**
   * UI key for context bar button background colour.
   */
  static readonly CONTEXT_BAR_BUTTON_BACKGROUND: string;
  /**
   * UI key for context bar button background colour when under pointer.
   */
  static readonly CONTEXT_BAR_BUTTON_ROLLOVER_BACKGROUND: string;
  /**
   * UI key for context bar button outline colour when under pointer.
   */
  static readonly CONTEXT_BAR_BUTTON_ROLLOVER_OUTLINE_FOREGROUND: string;
  /**
   * UI key for context bar button outline colour when held down.
   */
  static readonly CONTEXT_BAR_BUTTON_ARMED_OUTLINE_FOREGROUND: string;
  /**
   * A UI key for an adjustment applied to the margin of cycle buttons to move
   * the cycle icon close to the button edge.
   */
  static readonly CYCLE_BUTTON_ICON_MARGIN_ADJUSTMENT: string;
  /**
   * UI key for console background colour; used if painter is `null`.
   */
  static readonly CONSOLE_BACKROUND: string;
  /**
   * UI key for console background colour.
   */
  static readonly CONSOLE_BACKGROUND_PAINTER: string;
  /**
   * UI key for console output text colour.
   */
  static readonly CONSOLE_OUTPUT: string;
  /**
   * UI key for console error text colour.
   */
  static readonly CONSOLE_ERROR: string;
  /**
   * UI key for console warning text colour.
   */
  static readonly CONSOLE_WARNING: string;
  /**
   * UI key for console information text colour.
   */
  static readonly CONSOLE_INFO: string;
  /**
   * UI key for console text selection background colour.
   */
  static readonly CONSOLE_SELECTION_BACKGROUND: string;
  /**
   * UI key for console text selection foreground colour.
   */
  static readonly CONSOLE_SELECTION_FOREGROUND: string;
  /**
   * UI key for console font.
   */
  static readonly CONSOLE_FONT: string;
  /**
   * UI key for text notes panels (e.g., project notes) background colour.
   */
  static readonly NOTES_BACKGROUND: string;
  /**
   * UI key for text notes panels (e.g., project notes) foreground colour.
   */
  static readonly NOTES_FOREGROUND: string;
  /**
   * UI key for the foreground colour of `JLinkLabel`s.
   */
  static readonly LINK_LABEL_FOREGROUND: string;
  /**
   * Exterior border colour of mesage pop-ups.
   */
  static readonly MESSAGE_BORDER_EXTERIOR: string;
  /**
   * Interior border colour of mesage pop-ups.
   */
  static readonly MESSAGE_BORDER_EDGE: string;
  /**
   * Primary border colour of mesage pop-ups.
   */
  static readonly MESSAGE_BORDER_MAIN: string;
  /**
   * Background colour of mesage pop-ups.
   */
  static readonly MESSAGE_BACKGROUND: string;
  /**
   * Foreground (text) colour of mesage pop-ups.
   */
  static readonly MESSAGE_FOREGROUND: string;
  /**
   * Message pop-up border for informational messages.
   */
  static readonly MESSAGE_BORDER_INFORMATION: string;
  /**
   * Message pop-up border for dialog messages.
   */
  static readonly MESSAGE_BORDER_DIALOG: string;
  /**
   * UI key for project search field background colour.
   */
  static readonly PROJECT_FIND_BACKGROUND: string;
  /**
   * UI key for project search field foreground colour.
   */
  static readonly PROJECT_FIND_FOREGROUND: string;
  /**
   * UI key for plug-in installation notes and catalog info background colour.
   */
  static readonly PLUGIN_README_BACKGROUND: string;
  /**
   * UI key for plug-in installation notes and catalog info foreground colour.
   */
  static readonly PLUGIN_README_FOREGROUND: string;
  /**
   * UI key for the project area properties/notes tabs background color.
   */
  static readonly PROJECT_NOTES_TAB_BACKGROUND: string;
  /**
   * UI key for the background colour used for project view headers (Project
   * Files, Add New Task..., Properties/Notes, etc.)
   */
  static readonly PROJECT_HEADER_BACKGROUND: string;
  /**
   * UI key for the background colour used for project view headers (Project
   * Files, Add New Task..., Properties/Notes, etc.)
   */
  static readonly PROJECT_HEADER_FOREGROUND: string;
  /**
   * UI key for project search field background colour.
   */
  static readonly PREFS_BACKGROUND: string;
  /**
   * UI key for project search field foreground colour.
   */
  static readonly PREFS_FOREGROUND: string;
  /**
   * UI key for project search field foreground colour.
   */
  static readonly PREFS_HEADING: string;
  /**
   * UI key for the "head banner" foreground colour. This is a rectangular
   * banner with higher contrast than a standard label-on-panel. The most
   * prominent example is the `MultiCloseDialog`.
   */
  static readonly HEAD_BANNER_FOREGROUND: string;
  /**
   * UI key for the "head banner" backround colour. This is a rectangular
   * banner with higher contrast than a standard label-on-panel.
   */
  static readonly HEAD_BANNER_BACKGROUND: string;
  /**
   * An image filter used to create a disabled icon from a regular icon when
   * no disabled icon is explicitly set. If set, the value must be a subclass
   * of `java.awt.image.BufferedImageOp`. (This includes any filter in
   * the `ca.cgjennings.graphics.filters` package.)
   */
  static readonly DISABLED_ICON_FILTER: string;
  /**
   * A helper that returns a disabled version of any icon. Used by
   * look-and-feel implementations to provide default disabled icons.
   */
  static getDisabledIcon(p0: JavaObject<"javax.swing.JComponent">, p1: JavaObject<"javax.swing.Icon">): JavaObject<"javax.swing.Icon">;
}
declare type JavaType_ca_cgjennings_ui_theme_Theme = Theme;

/**
 * Icon that paints a pair of icons overtop of each other.
 */
declare class ThemedCompoundIcon {
  /**
   * Create a compound icon from a pair of icons.
   */
  constructor(p0: ThemedIcon, p1: ThemedIcon);
  /**
   * Create a compound icon from a pair of icon to be fetched with
   * `ResourceKit#getIcon`.
   */
  constructor(p0: string, p1: string);
  derive(p0: number, p1: number): ThemedIcon;
  disabled(): ThemedIcon;
  paintIcon(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"java.awt.Graphics">, p2: number, p3: number): void;
  getIconWidth(): number;
  getIconHeight(): number;
}
declare type JavaType_ca_cgjennings_ui_theme_ThemedCompoundIcon = ThemedCompoundIcon;

/**
 * A resolution independent icon that is drawn using glyphs (symbols) taken from
 * a font. A glyph icon can be created from a specific font, code point, and
 * colour description, but more commonly it is created either from a label or
 * descriptor. A label-based icon displays a letter chosen from automatically
 * from a label string, optionally with a solid circular background. A
 * descriptor is a compact string that describes how to compose the icon design.
 * A descriptor can be as simple as the single code point of the symbol you want
 * to display, or it can compose multiple glyphs using a combination of sizes,
 * positions, orientations, and colours. Descriptors have the following syntax:
 * 
 * 
 * 
 * <dl>
 * <dt><code>gly:</code><dd>This character sequence is used to distinguish a
 * glyph icon from a resource path, and is ignored here if present; it is
 * followed by one or more <em>layers</em>
 * separated by semicolons. Each layer consists of a single glyph and,
 * optionally, colour and layout information.
 * <dt><code>CP</code><dd>The hexadecimal code point of the glyph to show, or a
 * single character such as <code>A</code>. The special characters
 * <code>; ! % * , @</code> can only be indicated by hexadecimal code point. (By
 * convention the code point uses upper case letters, while colours use lower
 * case.)
 * <dt><code>!</code><dd>If present after a code point, the glyph is mirrored
 * from left-to-right.
 * <dt><code>%</code><dd>If present after a code point, the glyph is mirrored
 * from top-to-bottom.
 * <dt><code>*</code><dd>If present after a code point, the glyph is rotated 45
 * degrees clockwise. (Any rotation that is a multiple of 90 degrees can be
 * produced using a combination of <code>!</code>, <code>%</code>, and
 * <code>*</code>.)
 * <dt><code>,FG</code><dd>The foreground (glyph) colour, see below (optional).
 * <dt><code>,BG</code><dd>The background colour, see below (optional). When a
 * background colour is present, a filled circle (disc) is drawn behind the
 * glyph.
 * <dt><code>@</code><dd>This character indicates that a size and adjustment
 * block will follow. It must be present for any of the size, font size, or
 * offset components to occur. It is used to distinguish the adjustment block
 * from a colour block (which is optional).
 * <dt><code>Z</code><dd>The icon size (optional). This can be an integer number
 * of points or one of the following characters: <code>t</code> tiny,
 * <code>s</code> small, <code>S</code> medium small, <code>m</code> medium,
 * <code>M</code> medium large, <code>l</code> large, <code>L</code> very large,
 * <code>g</code> gigantic. The default is small, which is intended for menu
 * items and most buttons and labels. If an icon size is set in more than one
 * layer, the one closest to the end of the descriptor is used.
 * <dt><code>+|-ADJ</code><dd>This adjusts the font size, relative to the icon's
 * design grid (see below). It consists of either a plus sign (+) or minus sign
 * (-), followed by a number indicating the relative amount to increase or
 * decrease the font size for this glyph. The number may include a radix point
 * (.) and fractional component.
 * <dt><code>,DX</code><dd>Adjusts the relative horizontal position of the glyph
 * from center, in design grid units (see below).
 * <dt><code>,DY</code><dd>Adjusts the relative vertical position of the glyph
 * from center, in design grid units (see below).
 * <dt><code>;...</code><dd>Glyphs may be stacked by listing multiple layers
 * separated by semicolons (;). Layers are listed in order from bottom (drawn
 * first) to top (drawn last).
 * </dl>
 * 
 * <p>
 * <stromg>Icon colours</strong><br>
 * A colour is either a Web-style hex string or a single character that
 * describes a standard palette colour. The standard palette colours are: r
 * (red), o (orange), y (yellow), g (green), b (blue), i (indigo), v (violet), p
 * (pink), w (brown), t (teal) c (cyan), k (grey), 0 (black) or 1 (white). The
 * actual colour obtained may vary depending on the installed theme. A Web-style
 * colour can be 3 or 6 hex digits (4 or 8 if an alpha value is included) in
 * ARGB order (not RGBA). They may start with <code>#</code>, which is ignored.
 * Web colours may also be modified by the theme, although most themes do not do
 * so. To explicitly forbid modifying a colour, append a <code>!</code>. For
 * example, the following would produce pure red that cannot be modified:
 * <code>#f00!</code>, as would <code>ff0000!</code>. A <code>!</code> can be
 * added to a palette colour, but it has no effect as palette colours are always
 * determined by the theme.
 * 
 * <p>
 * Palette colours have light and dark variants which are chosen based on
 * whether the theme is light or dark. For example, a dark mode theme has dark
 * backgrounds, so the light variant is typically chosen. Using a capital letter
 * for the colour code will switch a light variant to dark or vice-versa. The
 * default colour when none is specified is a "typical" colour taken from the
 * theme designed to pair with standard label text.
 * 
 * <p>
 * If a background colour is specified, the background is drawn as a filled
 * circle (disc) behind the glyph. When a background colour is used, the
 * background defaults to using a dark colour for the background and a light
 * colour for the glyph, and the default foreground is white.
 * 
 * <p>
 * <strong>The design grid and icon position adjustments</strong><br>
 * The icon is composed against a hypothetical design grid that is 18 units by
 * 18 units. All size adjustments and position offsets use these units. Hence, a
 * <code>DX</code> value of 1 will shift the glyph 1/18 of the icon width to the
 * right of the center.
 */
declare class ThemedGlyphIcon {
  /**
   * Prefix used to identify a glyph icon descriptor to
   * `ResourceKit.getIcon()`. This is ignored, if present, at the start
   * of a descriptor string.
   */
  static readonly GLYPH_RESOURCE_PREFIX: string;
  /**
   * Creates a new glyph icon that displays a letter selected from a specified
   * string. For example, given the string `"The monkey is
   * happy."`, the icon might display the letter M (from monkey).
   * 
   * <p>
   * <strong>Note:</strong> Tag strings and descriptors, while both strings,
   * are interpreted completely differently.
   */
  constructor(p0: string, p1: JavaObject<"java.awt.Color">, p2: JavaObject<"java.awt.Color">);
  /**
   * Creates a new glyph icon that displays the specified code point using the
   * supplied font and colours.
   */
  constructor(p0: JavaObject<"java.awt.Font">, p1: number, p2: JavaObject<"java.awt.Color">, p3: JavaObject<"java.awt.Color">);
  /**
   * Creates a glyph icon from a descriptor that will draw glyphs from the
   * specified font. See the class description for descriptor syntax.
   */
  constructor(p0: JavaObject<"java.awt.Font">, p1: string);
  /**
   * Creates a glyph icon for a built-in icon from a compact string
   * descriptor. See the class description for descriptor syntax.
   */
  constructor(p0: string);
  derive(p0: number, p1: number): ThemedGlyphIcon;
  derive(p0: number): ThemedGlyphIcon;
  /**
   * Returns a new icon with the same image as this icon, but "tagged" with a
   * letter taken from a string. For example, given the string `"The monkey is
   * happy."`, the icon might be tagged with the letter M (from monkey).
   * 
   * <p>
   * Generally, for the tag to be legible this icon must either be blank, have
   * a background, or use a glyph that has a solid filled area around the
   * middle.
   */
  derive(p0: string): ThemedGlyphIcon;
  toString(): string;
  getIconWidth(): number;
  getIconHeight(): number;
  /**
   * Injects built-in icons into the script console window for visual
   * inspection.
   */
  static debugDump(): void;
}
declare type JavaType_ca_cgjennings_ui_theme_ThemedGlyphIcon = ThemedGlyphIcon;

/**
 * A simple interactive tool to aid in designing `ThemedGlyphIcon`s. You
 * can create these directly via that class, or by calling
 * `resources.ResourceKit#getIcon(java.lang.String)` with a `gly:`
 * pseudo-URL.
 */
declare class ThemedGlyphIconDesigner {
  constructor();
  static main(p0: string[]): void;
}
declare type JavaType_ca_cgjennings_ui_theme_ThemedGlyphIconDesigner = ThemedGlyphIconDesigner;

/**
 * Interface implemented by all Strange Eons icons.
 */
declare interface ThemedIcon {
  /**
   * Returns a new icon that renders the same image as this icon, but at a
   * different size.
   */
  derive(p0: number, p1: number): ThemedIcon;
  /**
   * Returns a new icon that renders the same image as this icon, but at a
   * different size.
   */
  derive(p0: number): ThemedIcon;
  /**
   * Returns a new icon that renders the same image as this icon, but as if
   * for a permanently disabled component.
   */
  disabled(): ThemedIcon;
  /**
   * Creates a themed icon from any arbitrary icon. If passed a themed icon,
   * returns it unchanged. If passed null, returns null. If passed some other
   * type of icon, it is converted to an equivalent themed icon.
   */
  create(p0: JavaObject<"javax.swing.Icon">): ThemedIcon;
  /**
   * Creates a themed icon based on the platform desktop icon for the
   * specified icon.
   */
  create(p0: JavaObject<"java.io.File">): ThemedIcon;
  tiny(): ThemedIcon;
  small(): ThemedIcon;
  mediumSmall(): ThemedIcon;
  medium(): ThemedIcon;
  mediumLarge(): ThemedIcon;
  large(): ThemedIcon;
  veryLarge(): ThemedIcon;
  gigantic(): ThemedIcon;
  readonly TINY: number;
  readonly SMALL: number;
  readonly MEDIUM_SMALL: number;
  readonly MEDIUM: number;
  readonly MEDIUM_LARGE: number;
  readonly LARGE: number;
  readonly VERY_LARGE: number;
  readonly GIGANTIC: number;
}
declare type JavaType_ca_cgjennings_ui_theme_ThemedIcon = ThemedIcon;

/**
 * An icon that whose image can change according to the installed `Theme`.
 * Supports {@linkplain MultiResolutionImageResource multi-resolution images}
 * using file name suffixes (such as `myicon@2x.png`).
 */
declare class ThemedImageIcon {
  /**
   * Creates a new themed icon from an image resource.
   */
  constructor(p0: string);
  /**
   * Creates a new themed icon from an image resource. If `deferLoading`
   * is `true`, then it will not be loaded until the first time it is
   * used. Otherwise, the image may start loading immediately in a background
   * thread.
   */
  constructor(p0: string, p1: boolean);
  /**
   * Creates a new themed icon with the specified size. This is a cover for
   * creating an icon of equal width and height.
   */
  constructor(p0: string, p1: number);
  /**
   * Creates a new themed icon with the specified size.
   */
  constructor(p0: string, p1: number, p2: number);
  /**
   * Creates a themed icon from a multiresolution image source.
   */
  constructor(p0: JavaObject<"java.awt.image.MultiResolutionImage">, p1: number, p2: number);
  /**
   * Creates a new themed icon directly from one or images. Each image should
   * be a different version of the same graphic, but scaled for a different
   * size or resolution. The initial size of the icon will be taken from the
   * size of the first image; this can be changed by calling
   * `#derive(int,int)`.
   * 
   * <p>
   * If only one source image is available, it is recommended to use
   * `ThemedSingleImageIcon` instead, as this will generally produce a
   * higher quality image.
   */
  constructor(...p0: JavaObject<"java.awt.image.BufferedImage">[]);
  /**
   * Returns the resource identifier for this icon. This will be null if the
   * icon was not created from a resource identifier.
   */
  getResource(): string;
  /**
   * Returns an image that can be used to render the icon's image at multiple
   * resolutions.
   */
  getMultiResolutionImage(): JavaObject<"java.awt.image.AbstractMultiResolutionImage">;
  /**
   * Returns an icon with the same base image as this icon, but which renders
   * with a different nominal size or state.
   */
  derive(p0: number, p1: number): ThemedImageIcon;
  disabled(): ThemedImageIcon;
  getIconWidth(): number;
  getIconHeight(): number;
  paintIcon(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"java.awt.Graphics2D">, p2: number, p3: number): void;
  toString(): string;
}
declare type JavaType_ca_cgjennings_ui_theme_ThemedImageIcon = ThemedImageIcon;

/**
 * An image icon that scales the source image appropriately for high DPI
 * displays. This is a simpler alternative to `ThemedImageIcon` that is
 * preferable when it is known that only one source image is available. Where a
 * `ThemedImageIcon` chooses an image from one or more possible
 * representations, this class will cache a high-quality pre-scaled image
 * adjusted for the desktop scale.
 */
declare class ThemedSingleImageIcon {
  /**
   * Creates a new, small icon from the specified image resource identifier.
   */
  constructor(p0: string);
  /**
   * Creates a new icon from the specified image resource identifier. This is
   * a cover for creating an icon of equal width and height.
   */
  constructor(p0: string, p1: number);
  /**
   * Creates a new icon from the specified image resource identifier. The
   * width and height should be given as if the desktop is not being scaled.
   */
  constructor(p0: string, p1: number, p2: number);
  /**
   * Creates a new, small icon from the specified image.
   */
  constructor(p0: JavaObject<"java.awt.image.BufferedImage">);
  /**
   * Creates a new icon from the specified image. This is a cover for creating
   * an icon of equal width and height.
   */
  constructor(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number);
  /**
   * Creates a new icon from the specified image. The width and height should
   * be given as if the desktop is not being scaled.
   */
  constructor(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number);
  /**
   * Returns the resource identifier for this icon. This will be null if the
   * icon was not created from a resource identifier.
   */
  getResource(): string;
  /**
   * Returns the source image that this icon will use as a basis for drawing.
   */
  getImage(): JavaObject<"java.awt.image.BufferedImage">;
  derive(p0: number, p1: number): ThemedIcon;
}
declare type JavaType_ca_cgjennings_ui_theme_ThemedSingleImageIcon = ThemedSingleImageIcon;

/**
 * Installs the `Theme` specified by the user's settings. If the theme
 * cannot be installed, a series of fallback mechanisms will be tried,
 * eventually ending with installing the system look and feel.
 */
declare class ThemeInstaller {
  /**
   * Returns the installed theme.
   */
  static getInstalledTheme(): Theme;
  /**
   * Convenience that returns whether the installed theme is dark, that
   * returns a default if no theme is installed.
   */
  static isDark(): boolean;
  /**
   * Installs a look and feel based on the user's preference setting.
   */
  static install(): void;
  /**
   * This method will ensure that some kind of basic, familiar look and feel
   * is installed. If the theme was successfully installed, it does nothing.
   * Otherwise it will try to install one or more fallback look and feels.
   */
  static ensureBaselineLookAndFeelInstalled(): void;
}
declare type JavaType_ca_cgjennings_ui_theme_ThemeInstaller = ThemeInstaller;

/**
 * A painter that tiles an image over the entire painted surface. For best
 * results, the caller should ensure that the tile image has seamless edges.
 */
declare class TiledImagePainter {
  /**
   * Creates a painter that loads its tile image from a resource.
   */
  constructor(p0: string);
  /**
   * Creates a painter that tiles the supplied image.
   */
  constructor(p0: JavaObject<"java.awt.image.BufferedImage">);
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"java.lang.Object">, p2: number, p3: number): void;
}
declare type JavaType_ca_cgjennings_ui_theme_TiledImagePainter = TiledImagePainter;

/**
 * A Theme implementation that wraps the
 * <a href="https://github.com/JFormDesigner/FlatLaf">FlatLaf</a>.
 */
declare class UltharTheme {
  constructor();
  getLookAndFeelClassName(): string;
  createLookAndFeelInstance(): JavaObject<"javax.swing.LookAndFeel">;
  modifyManagerDefaults(p0: JavaObject<"javax.swing.UIDefaults">): void;
  modifyLookAndFeelDefaults(p0: JavaObject<"javax.swing.UIDefaults">): void;
  getThemeGroup(): string;
  isDark(): boolean;
}
declare type JavaType_ca_cgjennings_ui_theme_UltharTheme = UltharTheme;

