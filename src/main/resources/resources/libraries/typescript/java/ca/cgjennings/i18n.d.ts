// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * A pluralizer for integer quantities. A pluralizer is used to select the
 * correct localized plural form for a given quantity. For example, in English
 * one writes "1 orange" but "2 oranges"; "1 ox" but "2 oxen". Depending on the
 * locale, a word may have one plural form or many. The pluralizer understands
 * the pluralization rules for the various locales that it supports, and it can
 * supply the correct form automatically so long as you set up your localization
 * files in the way that it expects.
 * 
 * <p>
 * Although you can request a pluralizer for any locale by calling
 * `#create(java.util.Locale)`, you do not normally create a pluralizer
 * yourself. Instead, you obtain a pluralizer from the appropriate
 * `Language`. For example, to pluralize text in the user interface
 * language, you would call `Language.getInterface().getPluralizer()` to
 * get the pluralizer for the user interface language.
 * 
 * <p>
 * The most common way to set up your `.properties` file when you want to
 * add a pluralizable string is to add a key for the singular form, then add a
 * separate key with "-pl" on the end for the plural. For example:
 * 
 * 
 * <p>
 * For locales with more than one plural form, additional keys would be defined
 * with the names `elephant-count-pl2`, `elephant-count-pl3`, and so
 * on. Locales that don't have plural forms would simply define the singular
 * form key.
 * 
 * <p>
 * Using a `Language` instance that has this `.properties` file
 * loaded, you could obtain a properly formatted and localized plural by calling
 * code similar to the following:
 * 
 * (The second `numElephants` argument is used to replace the `%d`
 * in the plural string.)
 */
declare class IntegerPluralizer {
  /**
   * Create a pluralizer for the default locale. If no more specific
   * pluralizer is available, a default pluralizer is returned that follows
   * the same rules as English.
   */
  static create(): IntegerPluralizer;
  /**
   * Create a pluralizer for the requested locale.
   * 
   * <p>
   * The base class includes built-in support for a number of languages. If
   * none of these is suitable, then it will attempt to instantiate a class in
   * this package with the name `IntegerPluralizer_<i>xx</i>`, where
   * <i>xx</i> is the language code for the locale. If this class cannot be
   * found and instantiated, then a default pluralizer is returned that
   * follows the same rules as English.
   */
  static create(p0: JavaObject<"java.util.Locale">): IntegerPluralizer;
  /**
   * Returns the plural form index to use for `number`. For example, the
   * English pluralizer returns plural form 0 (singular) if
   * `number == 1`, and otherwise returns 1 (first plural form).
   * 
   * <p>
   * <b>Subclasses that implement support for specific locales must override
   * this method.</b>
   */
  getPluralForm(p0: number): number;
  /**
   * Returns the plural form index to use for a `number`. This is the
   * long-sized analogue to `#getPluralForm(int)`.
   */
  getPluralForm(p0: number): number;
  /**
   * Returns the number of plural forms used by this pluralizer. For example,
   * an English pluralizer would return 2, a Japanese pluralizer would return
   * 1 (since Japanese doesn't use different word forms based on quantity),
   * and a Polish pluralizer would return 3.
   */
  getPluralFormCount(): number;
  /**
   * Returns a brief description, in English, of the rule used by the
   * pluralizer to select a plural form. Although the description is in
   * English, it follows a specific format so that it can be readily parsed to
   * format it for display. Each plural form is described on a separate line,
   * in increasing order, and each line is divided by a colon. Before the
   * colon comes a description of when the form applies, and after the colon
   * comes an example key name for a key with the base name "key". For
   * example:
   */
  getPluralFormDescription(): string;
  /**
   * Returns a key name based on a plural form index and base key name parts.
   * The value of `pluralForm` is 0 for the singular form, 1 for the
   * first plural form, 2 for the second plural form, and so on. (The exact
   * meaning of the plural form index is locale-dependent.) The returned key
   * name is composed by following this pattern:
   */
  createKey(p0: number, p1: string, p2: string, p3: string, p4: string): string;
  /**
   * Returns an appropriate plural form string based on an integer value. This
   * is a convenience method that is equivalent to
   * `pluralize( getLanguage(), number, resourceKeyBase )`.
   */
  pluralize(p0: number, p1: string): string;
  /**
   * Returns an appropriate plural form string based on an integer value. A
   * set of keys is generated as if by calling
   * `createKeys( resourceKeyBase, "", "", "-pl" )`. This means that the
   * following keys will be used:<br> `<i>resourceKeyBase</i>` singular
   * form<br> `<i>resourceKeyBase</i>-pl` first plural form<br>
   * `<i>resourceKeyBase</i>-pl2` second plural form<br>
   * ...
   * 
   * <p>
   * Of these keys, the appropriate key will be selected based on the value of
   * `number`, and then the value of this key in `language`
   * returned.
   */
  pluralize(p0: JavaObject<"resources.Language">, p1: number, p2: string): string;
  /**
   * Returns a pluralized string that has been formatted using the supplied
   * objects. This is a convenience for calling `String.format` on the
   * result of a call to `#pluralize(int, java.lang.String)`.
   */
  pluralize(p0: number, p1: string, ...p2: JavaObject<"java.lang.Object">[]): string;
  /**
   * Returns a pluralized string that has been formatted using the supplied
   * objects. This is a convenience for calling `String.format` on the
   * result of a call to
   * `#pluralize(resources.Language, int, java.lang.String)`.
   */
  pluralize(p0: JavaObject<"resources.Language">, p1: number, p2: string, ...p3: JavaObject<"java.lang.Object">[]): string;
  /**
   * Returns the default language instance that will be used by this
   * pluralizer to look up plural form strings.
   */
  getLanguage(): JavaObject<"resources.Language">;
  /**
   * Sets the language instance to use when looking up plural form strings.
   * (The default for new pluralizer instances is
   * `Language#getInterface()`.)
   */
  setLanguage(p0: JavaObject<"resources.Language">): void;
  toString(): string;
  /**
   * If this returns `true`, then there is no built-in pluralizer for
   * this pluralizer's locale and a default pluralizer is being used that
   * follows the same rules as English. When starting a translation, you can
   * test if pluralizer support needs to be added by running script code
   * similar to the following (where <i>ll</i> is the relevant language code):
   * 
   * If this prints `true`, then you should request that pluralization
   * support be added for your language. Alternatively, if you are familiar
   * with Java, you can add support yourself by writing a class with the name
   * `IntegerPluralizer_<i>ll</i>`. The class must be in the same
   * package as this class, and it must subclass `IntegerPluralizer` and
   * override the `#getPluralForm(int)`,
   * `#getPluralFormCount()`, and `#getPluralFormDescription()`
   * methods to implement the pluralization rule for the locale.
   */
  isFallbackPluralizer(): boolean;
}
declare type JavaType_ca_cgjennings_i18n_IntegerPluralizer = IntegerPluralizer;

declare class PatternExceptionLocalizer {
  static localize(p0: string, p1: JavaObject<"java.util.regex.PatternSyntaxException">): string;
}
declare type JavaType_ca_cgjennings_i18n_PatternExceptionLocalizer = PatternExceptionLocalizer;

