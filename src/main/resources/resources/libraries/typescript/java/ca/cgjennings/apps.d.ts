// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * Parses command line options for an application. To use a
 * `CommandLineParser`, provide a class (possibly a subclass of this
 * class) with public fields whose names match the desired options. The parser
 * will search for options in the command line arguments and match them against
 * fields in the class of the supplied object. When an option name matches a
 * field name, the value of the field will be set to reflect the value of the
 * option.
 * 
 * <p>
 * Depending on the type of the field, an option takes either 0 or 1 parameters.
 * If the type of the field is `boolean` or `Boolean`, it will take
 * no parameter. The value of the field will set to `true` if the option
 * is found, and otherwise it will not be changed. For other types, the argument
 * immediately following the option is taken to be its parameter. The following
 * field types can all be filled in automatically from this argument:
 * `String`, `File`, int, `Integer`, double, `Double`,
 * `Class`, `Locale`, and `Enum`. Strings are copied as-is.
 * Files are filled in as if by `new File( argument )`; classes as if by
 * `Class.forName( argument )`. Numeric types are filled in as if by the
 * appropriate `valueOf` or `parseInt` method. If a class is not
 * found or there is a syntax error in the format of a numeric parameter, a
 * suitable error message is printed. `Locales` are interpreted using the
 * same mechanism as that used for resource bundles, e.g., en_CA would refer to
 * Canadian English. `Enum` types will be assigned a value by converting
 * the parameter to upper case and invoking the enum's `valueOf` method on
 * the result.
 * 
 * <p>
 * If the type of a field is not one of the predefined types above, then the
 * type will be checked for a constructor that takes a single `String`
 * argument. If one exists, then it will be used to create the value to be
 * filled in the field by calling the constructor with the parameter string.
 * Otherwise, an `AssertionError` will be thrown.
 * 
 * <p>
 * Any arguments that are neither an option nor a parameter for an option will
 * be collected and, after parsing is completed, may be fetched using
 * `#getPlainArguments()` or `#getPlainFiles()`.
 */
declare class CommandLineParser {
  /**
   * Creates a new command line parser that matches the public fields of the
   * subclass.
   */
  constructor();
  /**
   * Sets the usage information to display when command line help is
   * requested.
   */
  setUsageText(p0: string): void;
  /**
   * Returns the usage text to display when command line help is requested.
   */
  getUsageText(): string;
  /**
   * Returns a copy of all of the arguments that were not used as options or
   * the value of an option. For a typical command line utility, this would be
   * the list of files on which the command is to operate. If the parser has
   * not parsed a command line, or if an error occurred during the last parse,
   * this will return `null`.
   */
  getPlainArguments(): string[];
  /**
   * Returns a copy of all of the arguments that were not used as options or
   * the value of an option as `File` objects. For a typical command
   * line utility, this would be the list of files on which the command is to
   * operate. If the parser has not parsed a command line, or if an error
   * occurred during the last parse, this will return `null`.
   */
  getPlainFiles(): JavaObject<"java.io.File">[];
  /**
   * Parses an application's command line arguments, filling in the matching
   * public fields of `target` as appropriate.
   */
  parse(p0: JavaObject<"java.lang.Object">, ...p1: string[]): void;
}
declare type JavaType_ca_cgjennings_apps_CommandLineParser = CommandLineParser;

