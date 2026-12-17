// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * String escape utilities.
 */
declare class EscapeUtil {
  /**
   * Escapes characters that have special meaning inside HTML.
   * Not suitable for use to escape text for use as an attribute of an
   * HTML element.
   */
  static escapeHtml(p0: string): string;
}
declare type JavaType_ca_cgjennings_text_EscapeUtil = EscapeUtil;

/**
 * Sorts a set of lines using various mechanisms. The base class sorts in
 * lexicographic order.
 */
declare class LineSorter {
  constructor();
  constructor(p0: boolean);
  /**
   * Sorts an array of strings. Depending on the details of the algorithm, the
   * returned array may or may not be the same.
   */
  sort(p0: string[]): string[];
}
declare type JavaType_ca_cgjennings_text_LineSorter = LineSorter;

/**
 * A `LineWrapper` breaks long strings into multiple lines. It is intended
 * for use with fixed-width code-like text rather than natural language text,
 * although it can be used with any string.
 */
declare class LineWrapper {
  /**
   * Creates a line wrapper with a default configuration. This is equivalent
   * to `LineWrapper( null, 78, 78, 4 )`.
   */
  constructor();
  /**
   * Creates a new line wrapper with the specified wrapper behaviour.
   */
  constructor(p0: string, p1: number, p2: number, p3: number);
  /**
   * Returns the break text.
   */
  getBreakText(): string;
  /**
   * Sets the break text.
   */
  setBreakText(p0: string): void;
  /**
   * Returns the line wrap length for the first line.
   */
  getFirstLineWrapLength(): number;
  /**
   * Sets the line wrap length for the first line.
   */
  setFirstLineWrapLength(p0: number): void;
  /**
   * Returns the line wrap length for lines after the first.
   */
  getFollowingLineWrapLength(): number;
  setFollowingLineWrapLength(p0: number): void;
  getWrapLengthTolerance(): number;
  setWrapLengthTolerance(p0: number): void;
  /**
   * Breaks a string into multiple lines, if necessary, using the current
   * line-wrapping parameters. If the string needs no breaking, the original
   * string is returned. Otherwise, a copy of the string is returned that has
   * the current break text inserted at the selected break points.
   */
  wrap(p0: string): string;
}
declare type JavaType_ca_cgjennings_text_LineWrapper = LineWrapper;

/**
 * Converts Markdown content to HTML.
 */
declare class MarkdownTransformer {
  /**
   * Creates a new transformer.
   */
  constructor();
  /**
   * Set the default language tag to use when rendering code blocks that do not
   * specify a language.
   */
  setDefaultCodeBlockLanguage(p0: string): void;
  /**
   * Retruns the default langauge tag used to highlight code blocks
   * that do not specify a language.
   */
  getDefaultCodeBlockLanguage(): string;
  /**
   * Render the input markdown as a complete HTML document with no title.
   */
  toHtmlDocument(p0: string): string;
  /**
   * Render the input markdown as a complete HTML document.
   */
  toHtmlDocument(p0: string, p1: string): string;
  /**
   * Render the input markdown as a fragment of HTML.
   */
  render(p0: string): string;
}
declare type JavaType_ca_cgjennings_text_MarkdownTransformer = MarkdownTransformer;

/**
 * Generates random text using a Markov model. The generator must be supplied
 * with a sample text model on which to base the produced text. The text must
 * consist of at least one word, and may consist of any number of words. A word
 * is any uninterrupted sequence of non-whitespace characters. Whitespace
 * characters have special meaning to the generator; any sequence of whitespace
 * is treated as if it were a single plain space.
 * <p>
 * The generator can produce either letter sequences or word sequences. When
 * generating a letter sequence, a specific number of letters is requested by
 * the caller; for word sequences, a specific number of words is requested. When
 * producing word sequences, the system can either choose whole words (in which
 * case every word generated will actually occur in the model text), or it can
 * create a sequence of pseudo-words, which are generated one letter at a time
 * and may include "words" that do not appear in the model text.
 * <p>
 * Markov modelling produces more realistic text than simply selecting items
 * (letters or words) at random from the model text. Markov models have an
 * <i>order</i>, and the next item that is chosen depends on the previous
 * <i>order</i> items. When <i>order</i> is 0, no previous items are taken into
 * account: the next item depends only on the frequency of items in the model.
 * If A appears twice as often as B, then A is twice as likely to be chosen. If
 * <i>order</i> is 1, then 1 previous item is considered. If the previous item
 * is C, and A follows C three times as often as B follows C, then A is three
 * times more likely to be chosen after a C is chosen.
 * <p>
 * High <i>order</i>s become increasingly likely to simply reproduce long
 * passages from the source text, because the number of possible choices drops
 * rapidly as the order increases. That is, there will often be only one item
 * that follows the previous <i>order</i>
 * items, so that item will be the only choice that can be made.
 */
declare class MarkovText {
  constructor();
  constructor(p0: string);
  constructor(p0: string, p1: JavaObject<"java.util.Random">);
  /**
   * Set the text used as a model for generating new text. The text will be
   * broken into words, where a word is any non-whitespace sequence. An
   * exception is thrown if the text does not contain at least one word.
   */
  setText(p0: string): void;
  /**
   * Returns the currently set Markov order. The Markov order determines how
   * many previous words or letters are used for context when choosing the
   * next word or letter.
   */
  getOrder(): number;
  /**
   * Set the Markov order to use for text generation. The Markov order
   * determines how many previous words or letters are used for context when
   * choosing the next word or letter.
   */
  setOrder(p0: number): void;
  /**
   * Generate `charCount` letters of text.
   */
  generateCharacters(p0: number): string;
  /**
   * Generate `wordCount` words of text, one letter at a time.
   */
  generatePseudowords(p0: number): string;
  /**
   * Generate `wordCount` words of text, one word at a time.
   */
  generateWords(p0: number): string;
}
declare type JavaType_ca_cgjennings_text_MarkovText = MarkovText;

/**
 * An extension of the basic `TemplateProcessor` which supports additional
 * symbols for looking up localized Strange Eons `Language` strings.
 * Template processors assist in the automated writing of scripts and other text
 * files by filling in a template file using variables and simple boolean
 * conditions.
 * <p>
 * Sections of the template that are to be generated automatically are marked
 * with <i>symbols</i>. A symbol consists of a special token placed between
 * braces. The tokens begin with a specific marker character and are followed by
 * an identifier. The identifier may consist of any characters except spaces or
 * the closing brace. The following codes are recognized:
 * <p>
 * <b>&#123;@key}</b><br>
 * Replaces the symbol with an interface `Language` string with the given
 * key.
 * <p>
 * <b>{#key}</b><br>
 * Replaces the symbol with a game `Language` string with the given key.
 * <p>
 * <b>{%<i>variable</i>}</b><br>
 * Replaces the symbol with the
 * {@linkplain #set(java.lang.String, java.lang.String) value of the specified variable}.
 * Throws an exception if the variable is undefined.
 * <p>
 * <b>{?<i>condition</i>} ... {/?<i>condition</i>}</b><br>
 * If the condition is set to `true`, then the text between the start and
 * end symbols will be included in the document. Otherwise, it will be left out.
 * Throws an exception if the condition has not been set.
 * <p>
 * <b>{!<i>condition</i>} ... {/!<i>condition</i>}</b><br>
 * If the condition is set to `false`, then the text between the start and
 * end symbols will be included in the document. Otherwise, it will be left out.
 * Throws an exception if the condition has not been set.
 */
declare class SETemplateProcessor {
  constructor(p0: TemplateProcessor);
  constructor(p0: JavaObject<"java.util.Locale">);
  constructor();
  /**
   * Sets the language to be used for @-symbols. (The default value is
   * `Language.getInterface()`.)
   */
  setInterfaceLanguage(p0: JavaObject<"resources.Language">): void;
  /**
   * Sets the language to be used for #-symbols. (The default value is
   * `Language.getGame()`.)
   */
  setGameLanguage(p0: JavaObject<"resources.Language">): void;
  /**
   * Processes a template stored in the application resources. The template
   * file must use the UTF-8 text encoding.
   */
  processFromResource(p0: string): string;
  /**
   * Creates a JavaScript string literal from a plain string. The string
   * literal will be surrounded with 'single quotes', and newlines, tabs,
   * backslashes, and single quotes within the string will be escaped.
   */
  static escapeScriptString(p0: string): string;
  /**
   * Creates a Java string literal from a plain string. The string literal
   * will be surrounded with "double quotes", and newlines, tabs, backslashes,
   * and double quotes will be escaped.
   */
  static escapeJavaString(p0: string): string;
}
declare type JavaType_ca_cgjennings_text_SETemplateProcessor = SETemplateProcessor;

/**
 * A template processor assists in the automated writing of scripts and other
 * text files by filling in a template file using variables and simple boolean
 * conditions. Sections of the template that are to be generated automatically
 * are marked with <i>symbols</i>. A symbol consists of a special token placed
 * between braces. The tokens begin with a specific marker character and are
 * followed by an identifier. The identifier may consist of any characters
 * except spaces or the closing brace. The following codes are recognized:
 * <p>
 * <b>{%<i>variable</i>}</b><br>
 * Replaces the symbol with the value of the variable. Throws an exception if
 * the variable is undefined.
 * <p>
 * <b>{?<i>condition</i>} ... {/?<i>condition</i>}</b><br>
 * If the condition is set to `true`, then the text between the start and
 * end symbols will be included in the document. Otherwise, it will be left out.
 * Throws an exception if the condition has not been set.
 * <p>
 * <b>{!<i>condition</i>} ... {/!<i>condition</i>}</b><br>
 * If the condition is set to `false`, then the text between the start and
 * end symbols will be included in the document. Otherwise, it will be left out.
 * Throws an exception if the condition has not been set.
 */
declare class TemplateProcessor {
  /**
   * Creates a new processor that uses the default locale when adding format
   * strings.
   */
  constructor();
  /**
   * Creates a new processor that uses the specified locale when adding format
   * strings.
   */
  constructor(p0: JavaObject<"java.util.Locale">);
  /**
   * Creates a new processor that copies its locales, variables, and
   * conditions from another processor.
   */
  constructor(p0: TemplateProcessor);
  /**
   * Returns the locale used to process format strings.
   */
  getLocale(): JavaObject<"java.util.Locale">;
  /**
   * Sets the locale used to process format strings. If `null`, the
   * default locale is set.
   */
  setLocale(p0: JavaObject<"java.util.Locale">): void;
  /**
   * Sets a variable.
   */
  ["set"](p0: string, p1: string): TemplateProcessor;
  /**
   * Sets a variable to the result of formatting the string using the template
   * processor's locale.
   */
  ["set"](p0: string, p1: string, ...p2: JavaObject<"java.lang.Object">[]): TemplateProcessor;
  /**
   * Sets a group of variable definitions from an array. The elements of the
   * array form pairs of variable names and values, with the names at even
   * array indices. Example:<br>
   * `setAll( "var1", "apple", "var2", "3.14159", "var3", "sun dance" )`
   */
  setAll(...p0: string[]): TemplateProcessor;
  /**
   * Returns the value of a variable.
   */
  ["get"](p0: string): string;
  /**
   * Sets the value of a condition.
   */
  setCondition(p0: string, p1: boolean): TemplateProcessor;
  /**
   * Returns `true` if the named condition is set.
   */
  isConditionSet(p0: string): boolean;
  /**
   * Processes a template, replacing the symbols as specified in the class
   * description.
   */
  process(p0: string): string;
}
declare type JavaType_ca_cgjennings_text_TemplateProcessor = TemplateProcessor;

