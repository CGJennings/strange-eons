// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * Create a text style that colours the text background according to the value
 * of the first parameter. It is parsed similarly to colours in HTML, using a
 * parameter of the form #rrggbb or #aarrggbb.
 */
declare class BackgroundColorStyleFactory {
  constructor();
  createStyle(p0: MarkupRenderer, p1: string[]): TextStyle;
  static getShared(): BackgroundColorStyleFactory;
}
declare type JavaType_ca_cgjennings_layout_BackgroundColorStyleFactory = BackgroundColorStyleFactory;

/**
 * An abstract class that allows subclasses to easily create classes that filter
 * out undesired break points returned by a `java.text.BreakIterator`
 * instance.
 * <p>
 * It works by wrapping an existing base `BreakIterator` that returns a
 * superset of the desired break points. Before any potential break point is
 * returned from the adaptor, the adapter will validate it by calling
 * `#isBreakValidInternal(int)`. If that returns `true`, then the
 * break is returned to the caller. If it returns `false`, the break will
 * be filtered out. The next valid break in the same direction will then be
 * substituted until an acceptable break is found.
 */
declare class BreakIteratorAdpater {
  constructor();
  constructor(p0: JavaObject<"java.util.Locale">);
  constructor(p0: JavaObject<"java.text.BreakIterator">);
  current(): number;
  first(): number;
  following(p0: number): number;
  getText(): JavaObject<"java.text.CharacterIterator">;
  setText(p0: JavaObject<"java.text.CharacterIterator">): void;
  last(): number;
  next(): number;
  next(p0: number): number;
  previous(): number;
  setBreakIterator(p0: JavaObject<"java.text.BreakIterator">): void;
  getBreakIterator(): JavaObject<"java.text.BreakIterator">;
}
declare type JavaType_ca_cgjennings_layout_BreakIteratorAdpater = BreakIteratorAdpater;

/**
 * Classes that can evaluate script tags implement this.
 */
declare interface Evaluator {
  evaluateScript(p0: string[]): JavaObject<"java.lang.Object">;
  evaluateExpression(p0: string): JavaObject<"java.lang.Object">;
}
declare type JavaType_ca_cgjennings_layout_Evaluator = Evaluator;

/**
 * Setting a default `EvaluatorFactory` for markup renderers allows them
 * to handle script tags.
 */
declare interface EvaluatorFactory {
  createEvaluator(p0: MarkupRenderer): Evaluator;
}
declare type JavaType_ca_cgjennings_layout_EvaluatorFactory = EvaluatorFactory;

/**
 * A break iterator that caches the breakpoints of another iterator. This is
 * useful when performing text layout, as break point analysis is used heavily
 * during this process.
 */
declare class FastBreakIterator {
  constructor(p0: JavaObject<"java.text.BreakIterator">);
  setText(p0: JavaObject<"java.text.CharacterIterator">): void;
  getText(): JavaObject<"java.text.CharacterIterator">;
  current(): number;
  first(): number;
  last(): number;
  following(p0: number): number;
  preceding(p0: number): number;
  next(p0: number): number;
  next(): number;
  previous(): number;
}
declare type JavaType_ca_cgjennings_layout_FastBreakIterator = FastBreakIterator;

/**
 * A parametric style that changes the font family.
 */
declare class FontFamilyStyleFactory {
  constructor();
  createStyle(p0: MarkupRenderer, p1: string[]): TextStyle;
  static getShared(): FontFamilyStyleFactory;
}
declare type JavaType_ca_cgjennings_layout_FontFamilyStyleFactory = FontFamilyStyleFactory;

/**
 * A parametric style that changes text point size.
 */
declare class FontSizeStyleFactory {
  constructor();
  createStyle(p0: MarkupRenderer, p1: string[]): TextStyle;
  static getShared(): FontSizeStyleFactory;
}
declare type JavaType_ca_cgjennings_layout_FontSizeStyleFactory = FontSizeStyleFactory;

/**
 * Create a text style that colours text according to the value of the
 * parameters. It is parsed similarly to colours in HTML, using a parameter of
 * the form #rrggbb or #aarrggbb (the # is optional).
 * <p>
 * Alternatively, the color may consist of floating point numbers between 0 and
 * 1 that describe hue, saturation, brightness, and (optionally) alpha
 * components as an angle (hue) and ratios, e.g. "180 0.5 0.5 0.5".
 */
declare class ForegroundColorStyleFactory {
  constructor();
  /**
   * Parse a color value from the tag's parameters. Returns `null` if
   * the parameters cannot be effectively parsed, in which case a style is
   * returned that has no effect.
   */
  static parseColor(p0: string[]): JavaObject<"java.awt.Color">;
  createStyle(p0: MarkupRenderer, p1: string[]): TextStyle;
  static getShared(): ForegroundColorStyleFactory;
}
declare type JavaType_ca_cgjennings_layout_ForegroundColorStyleFactory = ForegroundColorStyleFactory;

/**
 * This class overrides the `handleUnknownTag` method of
 * `MarkupRenderer` to allow arbitrary tags that vary with the gender of
 * some object.
 * <p>
 * More generally, it allows tags of the form <left/right> which will
 * generate either the left text or the right text depending on the "gender" the
 * renderer has been set to.
 * <p>
 * To prevent confusion with closing tags, if no text should be produced for a
 * given gender, the tag should indicate this with a hyphen, e.g.,
 * <-/something> would produce either "" or "something".
 * <p>
 * Some examples of how the tags can be used:
 * <ul>
 * <li> `<Jack/Diane> was a great scholar of old.`
 * <li> `The priest<-/ess> is angry.`
 * <li> `You bite <his/her/its/their> hand<-/-/-/s>.`
 * <li> `The <orange/yellow/red/green> key fits this lock.`
 * </ul>
 */
declare class GenderAwareMarkupRenderer {
  constructor();
  constructor(p0: number);
  /**
   * Sets the "gender" using a simple male/female rule. If female is
   * `true`, the second segment of a gender tag is used. If
   * `false`, the first segment is used.
   */
  setGender(p0: boolean): void;
  /**
   * Set the segment of gender tags to be used. A gender tag may have any
   * number of segments/separated/by/slashes. This index indicates which
   * segment to use. A common mapping is 0 = male, 1 = female,
   * 2 = plural ("they"), and 3 = neuter ("it").
   */
  setGender(p0: number): void;
  /**
   * Return the current gender setting as a `boolean`; `true`
   * indicates that the right side of gender-sensitive tags will be selected.
   */
  getGender(): number;
  /**
   * Returns a string identical to `s` except that the first character,
   * if any and if it has a capital version, is capitalized.
   */
  static capitalize(p0: string): string;
  static readonly GENDER_LEFT: number;
  static readonly GENDER_MIDDLE: number;
  static readonly GENDER_RIGHT: number;
}
declare type JavaType_ca_cgjennings_layout_GenderAwareMarkupRenderer = GenderAwareMarkupRenderer;

/**
 * A style factory that creates text styles that replace selections with images.
 * This factory is not normally created directly, but rather is used indirectly
 * from a `MarkupRenderer`.
 */
declare class GraphicStyleFactory {
  constructor(p0: number);
  setResolution(p0: number): void;
  getResolution(): number;
  /**
   * Create a style based on a list of parameters to be parsed, typically from
   * an <image> tag. The format of the parameters is as follows:<br>
   * `url [width [height]] [alignment [offset]]`
   */
  createStyle(p0: MarkupRenderer, p1: string[]): TextStyle;
  /**
   * Returns an absolute path for a file identifier that is relative to a
   * known base file.
   */
  static translateRelativePath(p0: string, p1: JavaObject<"java.io.File">): string;
  createStyle(p0: JavaObject<"resources.StrangeImage">): TextStyle;
  createStyle(p0: JavaObject<"resources.StrangeImage">, p1: number): TextStyle;
  createStyle(p0: JavaObject<"resources.StrangeImage">, p1: number, p2: number, p3: number, p4: number, p5: number): TextStyle;
  static fetchImage(p0: string): JavaObject<"java.awt.image.BufferedImage">;
  static imageExists(p0: string): boolean;
  static translatePathToImageURL(p0: string): JavaObject<"java.net.URL">;
  /**
   * Returns `true` if the image identifier appears to refer to a URL
   * rather than a local file.
   */
  static isURLString(p0: string): boolean;
  /**
   * Returns the shared image that represents a missing image.
   */
  static getMissingImage(): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_ca_cgjennings_layout_GraphicStyleFactory = GraphicStyleFactory;

/**
 * A TextLayout together with the positional information needed to draw it in
 * the position it was placed by a markup renderer. The renderer does this by
 * appending a sequence of segments that represent what it would have drawn if
 * it had been drawing. Note that a line may consist of multiple segments.
 */
declare class LayoutSegment {
  constructor(p0: JavaObject<"java.awt.font.TextLayout">, p1: number, p2: number, p3: number, p4: boolean, p5: number);
  getAscent(): number;
  getDescent(): number;
  getXOffset(): number;
  getYOffset(): number;
  getYBottom(): number;
  isStartOfLine(): boolean;
  getSourceParagraphIndex(): number;
  draw(p0: JavaObject<"java.awt.Graphics2D">): void;
  draw(p0: JavaObject<"java.awt.Graphics2D">, p1: number, p2: number): void;
  translate(p0: number, p1: number): void;
}
declare type JavaType_ca_cgjennings_layout_LayoutSegment = LayoutSegment;

/**
 * This class lays out paragraphs that use a specialized HTML-like markup
 * language. The markup does not require any special introductory tags, such as
 * <markup> or <body>. Tags which are not understood are ignored.
 * Unlike the usual rules for HTML, sequences of more than one whitespace
 * character are significant and retained.
 * <p>
 * Users may add arbitrary new tags to the system, but the following set of tags
 * are understood by default (as well as their closing tag when appropriate):
 * <p>
 * Renderers support six kinds of tags: built-in, replacement, user-defined,
 * non-parametric style, parametric style, and interpreted tags.
 * <p>
 * Built-in tags perform special functions within the renderer environment and
 * are always available.
 * <p>
 * Replacement tags are defined by the (programmer) user. They allow tags to be
 * replaced by arbitrary text strings.
 * <p>
 * User-defined tags are essentially the same as replacement tags, but they are
 * defined by the end user using the <define> built-in tag.
 * <p>
 * Non-parametric style tags are tags that do not take parameters and apply a
 * `TextStyle` to the text they enclose. Examples include the <b>
 * (bold) and <i> (italic) tags. `TextStyle`s consist of one or more
 * `TextAttribute`s and their values; a single non-parametric tag can
 * therefore have multiple effects.
 * <p>
 * Parametric style tags are tags that can include parameters which are parsed
 * by a `ParametricStyleFactory`. The factory will return a
 * `TextStyle` based on the tag's parameters, which is then applied to the
 * block it encloses. Examples include the <color>/<colour> and
 * <image> tags.
 * <p>
 * Interpreted tags include all tags not recognized as any of the other types.
 * These tags are passed to `#handleUnknownTag`, which is given the
 * opportunity to do something with it. Generally, if it wishes to handle the
 * tag it will return a replacement string. The `MarkupRenderer` base
 * class uses this to replace Unicode character tags with their equivalent
 * Unicode characters. The `GenderAwareMarkupRenderer` subclass uses this
 * to parse tags that include masculine and feminine variants that are selected
 * based upon a gender supplied to the renderer (as in <his/her>).
 */
declare class MarkupRenderer {
  /**
   * Do not try to force text that is too long to fit in the draw rectangle.
   */
  static readonly FIT_NONE: number;
  /**
   * Try to fit text that is too long for the draw rectangle by reducing
   * interline spacing.
   */
  static readonly FIT_TIGHTEN_LINE_SPACING: number;
  /**
   * Try to fit text that is too long for the draw rectangle by scaling down
   * the text. Note that this can be time consuming, and that it will augment
   * your specified styles with `TextTransform` style
   * `TextAttribute`s.
   */
  static readonly FIT_SCALE_TEXT: number;
  /**
   * Try to fit text that is too long for the draw rectangle by first reducing
   * spacing, then scaling down the text if that is not enough.
   */
  static readonly FIT_BOTH: number;
  /**
   * Lines are left-justified.
   */
  static readonly LAYOUT_LEFT: number;
  /**
   * Lines are centered.
   */
  static readonly LAYOUT_CENTER: number;
  /**
   * Lines are right-justified.
   */
  static readonly LAYOUT_RIGHT: number;
  /**
   * Paragraphs are aligned to the top of the rectangle.
   */
  static readonly LAYOUT_TOP: number;
  /**
   * Paragraphs are centered in the middle of the rectangle.
   */
  static readonly LAYOUT_MIDDLE: number;
  /**
   * Paragraphs are aligned to the bottom of the rectangle.
   */
  static readonly LAYOUT_BOTTOM: number;
  /**
   * Paragraphs should be justified.
   */
  static readonly LAYOUT_JUSTIFY: number;
  setPageShape(p0: PageShape): void;
  getPageShape(): PageShape;
  /**
   * Set the factory used to handle script tags.
   */
  static setEvaluatorFactory(p0: EvaluatorFactory): void;
  /**
   * Get the factory used to handle script tags.
   */
  static getEvaluatorFactory(): EvaluatorFactory;
  static setDefaultExpansionLimit(p0: number): void;
  static getDefaultExpansionLimit(): number;
  getExpansionLimit(): number;
  setExpansionLimit(p0: number): void;
  /**
   * Create a new markup layout engine with a set of default styles. A
   * resolution of 72 dots per inch (typical for screen display) is used.
   */
  constructor();
  /**
   * Create a new markup layout engine with a set of default styles. The dpi
   * value allows scaling the output for a given resolution. This is important
   * so that, for example, font point sizes are interpreted correctly.
   */
  constructor(p0: number);
  /**
   * Set the style associated with a non-parametric tag. If a style was set
   * previously for this tag, it will be replaced by the new style. Do not
   * include the angle brackets in the tag name. If a replacement was
   * associated with this tag, the replacement will be removed.
   */
  setStyleForTag(p0: string, p1: TextStyle): void;
  /**
   * Return the `TextStyle` associated with the tag, or `null` if
   * the tag does not have a non-parametric style set (including if it has a
   * replacement or parametric style set).
   */
  getStyleForTag(p0: string): TextStyle;
  /**
   * Set a parameter-based style for the given tag. When this tag occurs in
   * the markup text, the factory will be used to create the actual style
   * based on the tag's parameters.
   */
  setParametricStyleForTag(p0: string, p1: ParametricStyleFactory): void;
  /**
   * Return the `ParametricStyleFactory` associated with the tag, or
   * `null` if the tag does not have a style set (including if it has a
   * replacement or style set).
   */
  getParametricStyleForTag(p0: string): ParametricStyleFactory;
  /**
   * Set a replacement string to be associated with a particular tag. When
   * this tag occurs in the markup text, it will be replaced by the specified
   * repalcement.
   */
  setReplacementForTag(p0: string, p1: string): void;
  /**
   * Return the replacement `String` associated with the tag, or
   * `null` if the tag does not have a replacement set (including if it
   * has a style or parametric style set).
   */
  getReplacementForTag(p0: string): string;
  /**
   * If a style or replacement is associated with this tag, the style will be
   * removed and the tag will be treated as an unknown tag.
   */
  removeTag(p0: string): void;
  /**
   * Removes the style information associated with all tags. Break and heading
   * tags will still cause line breaks.
   */
  removeAllTags(): void;
  /**
   * Set the default style applied to text before any tags are applied. It is
   * permissible to modify this style even if it was not created by the
   * caller.
   */
  setDefaultStyle(p0: TextStyle): void;
  /**
   * Return the current default style applied to text before any tags are
   * applied.
   */
  getDefaultStyle(): TextStyle;
  /**
   * Set whether tags close themselves at the end of each line by default.
   * This is a default that can be changed within a markup block using
   * <autoclose> or <manualclose>.
   */
  setAutoclose(p0: boolean): void;
  /**
   * Return whether outstanding tags are automatically closed at the end of
   * each line by default.
   */
  getAutoclose(): boolean;
  /**
   * Set the markup string to be rendered.
   */
  setMarkupText(p0: string): void;
  /**
   * Return the current markup string to be rendered by this instance.
   */
  getMarkupText(): string;
  /**
   * Set whether text that exceeds its bounding rectangle is marked with a red
   * box.
   */
  setMarkBadBox(p0: boolean): void;
  /**
   * Get whether text that exceeds its bounding rectangle is marked with a red
   * box.
   */
  getMarkBadBox(): boolean;
  /**
   * Set the fitting methods that will be used to shrink text that is too long
   * to fit in its rendering rectangle. One of FIT_NONE,
   * FIT_TIGHTEN_LINE_SPACING, FIT_SCALE_TEXT, or FIT_BOTH.
   */
  setTextFitting(p0: number): void;
  /**
   * Get the current text fitting method.
   */
  getTextFitting(): number;
  /**
   * Limit the text scaling algorithm to scale down to no more than
   * `factor` * 100% of the original size.
   */
  setScalingLimit(p0: number): void;
  /**
   * Set the fractional increment at which text is scaled; the precision of
   * text scaling is limited to 1/`limit`.
   */
  setScalingFractionalLimit(p0: number): void;
  getScalingFractionalLimit(): number;
  /**
   * Get the current limit on text scaling to fit text in a rendering
   * rectangle.
   */
  getScalingLimit(): number;
  /**
   * Set the minimum tightness to use when using line tightening to reduce
   * text size.
   */
  setTightnessLimit(p0: number): void;
  /**
   * Get the current minimum tighness to use when using line tightening to
   * reduce text size.
   */
  getTightnessLimit(): number;
  /**
   * Set the maximum line spacing value. Normal line spacing is 1.0; double
   * spaced would be 2.0. For tighter lines, use a value less than 1.0. This
   * is a maximum value; if the text fitting method allows line tightening,
   * the actual line spacing may be less. For minimal space between lines, use
   * a tightnes of 0.
   */
  setLineTightness(p0: number): void;
  /**
   * Get the current maximum line tightness.
   */
  getLineTightness(): number;
  /**
   * Sets the default horizontal and vertical alignment of text within the
   * draw rectangle. This is a binary or of one of
   * `#LAYOUT_LEFT`, `#LAYOUT_RIGHT`, and `#LAYOUT_CENTER`
   * with one of `#LAYOUT_TOP`, `#LAYOUT_BOTTOM`, or
   * `#LAYOUT_MIDDLE`, and optionally with `#LAYOUT_JUSTIFY`.
   */
  setAlignment(p0: number): void;
  /**
   * Returns the default alignment of text within the draw rectangle; the
   * alignment can be changed using markup.
   */
  getAlignment(): number;
  /**
   * Set the horizontal alignment of heading text tags (h1, h2, etc.).
   */
  setHeadlineAlignment(p0: number): void;
  /**
   * Returns the default alignment of headline text within the draw rectangle.
   */
  getHeadlineAlignment(): number;
  /**
   * Return the distance, in inches, between tab stops.
   */
  getTabWidth(): number;
  getTabWidths(): number[];
  /**
   * Set the distance, in inches, between tab stops.
   */
  setTabWidth(p0: number): void;
  setTabWidths(p0: number[]): void;
  /**
   * Lay out the current markup text using the current styles and settings
   * within the specified rectangle. Returns the y-coordinate where the next
   * line would start.
   */
  draw(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"java.awt.geom.Rectangle2D">): number;
  drawAsSingleLine(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"java.awt.geom.Rectangle2D">): number;
  /**
   * Simulate rendering the current markup without drawing anything, returning
   * the height that the text would have covered.
   */
  measure(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"java.awt.geom.Rectangle2D">): number;
  /**
   * Instead of drawing the text, appends a sequence of `LayoutSegment`s
   * list; these segments can then be used by the caller to evaluate,
   * customize and/or draw the layout. For example, by creating a segment list
   * for an infinitely high rectangle, the resulting list of segments could be
   * laid out on a sequence of pages for printing by adjusting their
   * y-coordinates.
   */
  appendSegments(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"java.awt.geom.Rectangle2D">, p2: JavaObject<"java.util.List">): void;
  /**
   * Process a markup string, retaining only any definitions that are created.
   * Once some markup is processed (other than a library) all definitions will
   * be cleared again. Therefore, any required libraries must be added before
   * <i>each</i> call to `setMarkupText`.
   * <p>
   * This method clears the current markup text.
   */
  parseLibrary(p0: string): void;
  /**
   * Use `#parseLibrary(java.lang.String)`.
   */
  addLibrary(p0: string): void;
  /**
   * Create a new user-defined definition.
   */
  setDefinitionForTag(p0: string, p1: string): void;
  /**
   * Converts a `Strings` containing <br> tags into one that uses
   * newlines instead. This is not required before sending markup to the draw
   * system. Rather, this is intended for use when deserializing markup that
   * has had newlines converted into <br> tags for convenience of
   * encoding.
   * <p>
   * By design, this method recognizes only the exact sequence <, b, r,
   * >: it is case-sensitive and does not recognize </br>. It does
   * not differentiate between regular tags and nested tags that form
   * arguments of other tags.
   */
  static convertTagsToLinebreaks(p0: string): string;
  /**
   * Try to parse `p` as a measurement. If is a valid measurement,
   * returns the measurement in inches. Otherwise, returns a negative number.
   * Measurements consist of a positive floating point number optionally
   * followed by a unit (with no intervening whitespace). Valid units are cm,
   * in (inches), and pt (points). The default unit is cm.
   */
  static parseMeasurement(p0: string): number;
  static DEBUG: boolean;
  static USE_PATCHED_LINE_BREAKER: boolean;
  /**
   * Warning: the fast line breaker is buggy; it works in most cases but
   * sometimes incorrectly breaks a line in the middle of a word.
   */
  static USE_FAST_LINE_BREAKER: boolean;
  /**
   * Returns the base file that the formatter may optionally use to complete
   * relative path names, or `null` if none is defined.
   */
  getBaseFile(): JavaObject<"java.io.File">;
  /**
   * Sets the base file that the formatter may optionally use to complete
   * relative path names.
   */
  setBaseFile(p0: JavaObject<"java.io.File">): void;
  toString(): string;
}
declare type JavaType_ca_cgjennings_layout_MarkupRenderer = MarkupRenderer;

/**
 * Converts markup written for a `MarkupRenderer` into simple HTML. It
 * works by taking advantage of the customizability of `MarkupRenderer`'s
 * tag handling to insert "invisible" tags back into the markup. The tags are
 * made invisible by surrounding them with special, non-printing characters
 * instead of angle brackets. After the markup is processed, the styled text is
 * converted back into plain text and the invisible tags are converted back into
 * regular tags.
 * <p>
 * This approach allow us to ensure that the markup is processed in exactly the
 * same way as standard markup before being handed to the HTML converter.
 */
declare class MarkupToHTMLConverter {
  /**
   * Creates a new converter with default settings.
   */
  constructor();
  /**
   * Converts the given markup to HTML.
   */
  markupToHTML(p0: string): string;
  /**
   * Converts the given markup to HTML, using the given title for the HTML.
   */
  markupToHTML(p0: string, p1: string): string;
  /**
   * Converts the given markup to HTML, using the given title and style for the
   * HTML.
   */
  markupToHTML(p0: string, p1: string, p2: string): string;
  setDPIForInlineImages(p0: number): void;
  getDPIForInlineImages(): number;
  static dpiForInlineImages: number;
}
declare type JavaType_ca_cgjennings_layout_MarkupToHTMLConverter = MarkupToHTMLConverter;

/**
 * Shapes the left and right margins of rendered text. The shape is defined in
 * terms of insets relative to the original margins. A `PageShape` returns
 * insets based on the range of Y-positions covered by a line of text. Positive
 * inset values always reduce the margins; negative values increase them. A zero
 * inset leaves the margin unchanged.
 */
declare class PageShape {
  constructor();
  /**
   * Return the narrowest (maximum) left edge inset between y1 and y2. y1 must
   * be <= y2.
   */
  getLeftInset(p0: number, p1: number): number;
  /**
   * Return the narrowest (maximum) right edge inset between y1 and y2. y1
   * must be <= y2.
   */
  getRightInset(p0: number, p1: number): number;
  /**
   * This function is called when the markup renderer is painting its text box
   * for debugging purposes. It should draw lines or a shape to indicate how
   * the margins are modified by this shape. The default implementation
   * samples the left and right insets at regular intervals to construct an
   * approximate shape. Subclasses are encouraged to override this to provide
   * more efficient and/or more accurate implementations.
   */
  debugDraw(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"java.awt.geom.Rectangle2D">): void;
  /**
   * A standard shape that causes the text to conform to its layout rectangle.
   * This is the default shape for a `MarkupRenderer`. It works just as
   * if using `new InsetShape(0,0)`, although it may use an optimized
   * implementation.
   */
  static readonly RECTANGLE_SHAPE: PageShape;
}
declare type JavaType_ca_cgjennings_layout_PageShape = PageShape;

/**
 * This interface represents objects that can create text styles that depend on
 * the value of one or more parameters.
 */
declare interface ParametricStyleFactory {
  createStyle(p0: MarkupRenderer, p1: string[]): TextStyle;
}
declare type JavaType_ca_cgjennings_layout_ParametricStyleFactory = ParametricStyleFactory;

/**
 * A combination of `TextAttribute`s that represents a particular style of
 * text (a heading, for example).
 */
declare class TextStyle {
  /**
   * Create a new, empty style.
   */
  constructor();
  /**
   * Create a new style which initially consists of the specified styles.
   */
  constructor(...p0: JavaObject<"java.lang.Object">[]);
  /**
   * Create a new style which initially consists of a single style. This may
   * optimize internal storage for a style with only a single member, but does
   * not preclude adding additional members later.
   */
  constructor(p0: JavaObject<"java.awt.font.TextAttribute">, p1: JavaObject<"java.lang.Object">);
  /**
   * Add a new `TextAttribute` to this style.
   */
  add(p0: JavaObject<"java.awt.font.TextAttribute">, p1: JavaObject<"java.lang.Object">): void;
  /**
   * Add an arbitrarily long sequence of styles and values. The sequence of
   * arguments must come in pairs of `TextAttribute`s followed by
   * `Object` values.
   */
  add(...p0: JavaObject<"java.lang.Object">[]): void;
  /**
   * Add all the attributes of the `sourceStyle` to this style.
   */
  add(p0: TextStyle): void;
  /**
   * Get the value for a `TextAttribute` in this style. Returns
   * `null` if the attribute has not been specified.
   */
  ["get"](p0: JavaObject<"java.awt.font.TextAttribute">): JavaObject<"java.lang.Object">;
  /**
   * Remove a `TextAttribute` from the style.
   */
  remove(p0: JavaObject<"java.awt.font.TextAttribute">): void;
  /**
   * Returns whether the specified attribute is a member of this style.
   */
  contains(p0: JavaObject<"java.awt.font.TextAttribute">): boolean;
  /**
   * Apply this style to a range of characters in an `AttributedString`.
   */
  applyStyle(p0: JavaObject<"java.text.AttributedString">, p1: number, p2: number): void;
  /**
   * Apply a style to all characters in an `AttributedString`.
   */
  applyStyle(p0: JavaObject<"java.text.AttributedString">): void;
  /**
   * A shared instance of a style that will render serif text. If this
   * instance is modified, everyone using it is also affected.
   */
  static readonly SERIF_STYLE: TextStyle;
  /**
   * A shared instance of a style that will render sans serif text. If this
   * instance is modified, everyone using it is also affected.
   */
  static readonly SANSSERIF_STYLE: TextStyle;
  /**
   * A shared instance of a style that will render sans serif text. If this
   * instance is modified, everyone using it is also affected.
   */
  static readonly TYPEWRITER_STYLE: TextStyle;
  /**
   * A shared instance of a style that will render bold text. If this instance
   * is modified, everyone using it is also affected.
   */
  static readonly BOLD_STYLE: TextStyle;
  /**
   * A shared instance of a style that will render italic text. If this
   * instance is modified, everyone using it is also affected.
   */
  static readonly ITALIC_STYLE: TextStyle;
  static readonly UPRIGHT_STYLE: TextStyle;
  /**
   * A shared instance of a style that will render superscript text. If this
   * instance is modified, everyone using it is also affected.
   */
  static readonly SUPERSCRIPT_STYLE: TextStyle;
  /**
   * A shared instance of a style that will render subscript text. If this
   * instance is modified, everyone using it is also affected.
   */
  static readonly SUBSCRIPT_STYLE: TextStyle;
  /**
   * A shared instance of a style that will render struck out text. If this
   * instance is modified, everyone using it is also affected.
   */
  static readonly STRIKETHROUGH_STYLE: TextStyle;
  /**
   * A shared instance of a style that will render underlined text. If this
   * instance is modified, everyone using it is also affected.
   */
  static readonly UNDERLINE_STYLE: TextStyle;
  /**
   * A shared instance of a style that will enable kerning of text. If this
   * instance is modified, everyone using it is also affected.
   */
  static readonly KERNING_ON: TextStyle;
  /**
   * A shared instance of a style that will disable kerning of text. If this
   * instance is modified, everyone using it is also affected.
   */
  static readonly KERNING_OFF: TextStyle;
  /**
   * A shared instance of a style that will enable optional ligature
   * replacement. If this instance is modified, everyone using it is also
   * affected.
   */
  static readonly LIGATURES_ON: TextStyle;
  /**
   * A shared instance of a style that will disable optional ligature
   * replacement. If this instance is modified, everyone using it is also
   * affected.
   */
  static readonly LIGATURES_OFF: TextStyle;
  /**
   * A shared instance of a style that will enable justification. If this
   * instance is modified, everyone using it is also affected.
   */
  static readonly JUSTIFY: TextStyle;
  /**
   * A shared instance of a style that will render "plain" text, removing any
   * italic and bold effects.
   */
  static readonly PLAIN_STYLE: TextStyle;
  /**
   * Standard colours.
   */
  static readonly COLOR_BLACK: TextStyle;
  static readonly COLOR_WHITE: TextStyle;
  static readonly COLOR_LTGREY: TextStyle;
  static readonly COLOR_GREY: TextStyle;
  static readonly COLOR_DKGREY: TextStyle;
  static readonly COLOR_RED: TextStyle;
  static readonly COLOR_ORANGE: TextStyle;
  static readonly COLOR_YELLOW: TextStyle;
  static readonly COLOR_GREEN: TextStyle;
  static readonly COLOR_BLUE: TextStyle;
  static readonly COLOR_PURPLE: TextStyle;
  static readonly COLOR_BROWN: TextStyle;
  toString(): string;
}
declare type JavaType_ca_cgjennings_layout_TextStyle = TextStyle;

/**
 * A parametric style that changes text tracking (spacing between letters).
 */
declare class TrackingStyleFactory {
  constructor();
  createStyle(p0: MarkupRenderer, p1: string[]): TextStyle;
  static getShared(): TrackingStyleFactory;
}
declare type JavaType_ca_cgjennings_layout_TrackingStyleFactory = TrackingStyleFactory;

/**
 * Produce different text widths based on the parameter to the width tag.
 */
declare class WeightStyleFactory {
  constructor();
  createStyle(p0: MarkupRenderer, p1: string[]): TextStyle;
  static getShared(): WeightStyleFactory;
}
declare type JavaType_ca_cgjennings_layout_WeightStyleFactory = WeightStyleFactory;

/**
 * Produce different text widths based on the parameter to the width tag.
 */
declare class WidthStyleFactory {
  constructor();
  createStyle(p0: MarkupRenderer, p1: string[]): TextStyle;
  static getShared(): WidthStyleFactory;
}
declare type JavaType_ca_cgjennings_layout_WidthStyleFactory = WidthStyleFactory;

