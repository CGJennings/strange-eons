// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * A log record formatter that is less verbose than `SimpleFormatter`. It
 * only prints the time/date/location header when the calling method changes.
 */
declare class BriefLogFormatter {
  constructor();
  /**
   * Format the given LogRecord.
   */
  format(p0: JavaObject<"java.util.logging.LogRecord">): string;
}
declare type JavaType_ca_cgjennings_util_BriefLogFormatter = BriefLogFormatter;

/**
 * Parses strings that represent a command line into a list of arguments,
 * possibly performing simple variable replacements.
 */
declare class CommandFormatter {
  /**
   * Creates a new command formatter that has no variables defined except the
   * reserved % variable.
   */
  constructor();
  /**
   * Creates a new command formatter, populating the table of variables from
   * an array of strings. This array must contain an even number of strings,
   * forming a number of pairs. The first string of each pair is a one
   * character variable name, and the second is the value to assign to that
   * name.
   */
  constructor(...p0: string[]);
  /**
   * Creates a new command formatter, populating the table of variables from a
   * map.
   */
  constructor(p0: JavaObject<"java.util.Map">);
  /**
   * Defines a variable that will replaced when formatting a command. When a
   * percent sign (%) occurs in a command template and is followed by this
   * variable name, it will be replaced by calling `value.toString()`.
   * Setting a variable name to `null` will remove the variable, if it
   * has been defined. The variable % is reserved so that the sequence "%%"
   * always produces "%" in the formatted command.
   */
  setVariable(p0: number, p1: JavaObject<"java.lang.Object">): void;
  /**
   * Returns the value of a variable, or `null` if the variable is not
   * defined.
   */
  getVariable(p0: number): JavaObject<"java.lang.Object">;
  /**
   * Evaluates a variable to return its string expansion in a formatted
   * command. This is done by obtaining the variable's assigned value and
   * calling its `toString()` method.
   */
  evaluateVariable(p0: number): string;
  /**
   * Given a template for a command line that may include variables, returns
   * an array of the tokens that make up the command. Tokens are separated by
   * whitespace, except that tokens
   */
  formatCommand(p0: string): string[];
}
declare type JavaType_ca_cgjennings_util_CommandFormatter = CommandFormatter;

/**
 * Clones an object by round-tripping through serialization.
 */
declare class SerialClone {
  /**
   * Clones an object by round-tripping through serialization.
   */
  static clone(p0: JavaObject<"java.io.Serializable">): JavaObject<"java.io.Serializable">;
}
declare type JavaType_ca_cgjennings_util_SerialClone = SerialClone;

/**
 * A subclass of `java.util.Properties` that stores its entries in sorted
 * order.
 */
declare class SortedProperties {
  /**
   * Creates a new, empty sorted properties instance with no parent.
   */
  constructor();
  /**
   * Creates a new, empty sorted properties instance with the specified
   * parent.
   */
  constructor(p0: JavaObject<"java.util.Properties">);
  /**
   * Returns the keys of all properties stored in this instance, in sorted
   * order.
   */
  keys(): JavaObject<"java.util.Enumeration">;
  /**
   * Return a comparator that will be used to sort the keys. If `null`
   * is returned, keys will be sorted according to their natural order.
   */
  getComparator(): JavaObject<"java.util.Comparator">;
  /**
   * Set the comparator that will be used to sort the keys. If `null`,
   * keys will be sorted according to their natural order.
   */
  setComparator(p0: JavaObject<"java.util.Comparator">): void;
}
declare type JavaType_ca_cgjennings_util_SortedProperties = SortedProperties;

