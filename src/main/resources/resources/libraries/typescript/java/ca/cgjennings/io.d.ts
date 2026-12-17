// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * An output stream that writes to a file, but it writes initially to a file
 * other than the one requested. If the process succeeds and the file is closed
 * without any exceptions, then the temporary file is overwritten with the new
 * content. If an exception is thrown while the file is written or the is never
 * closed, then the original file is not modified.
 * <p>
 * <b>WARNING: NOT YET IMPLEMENTED</b>
 */
declare class BackingOutputStream {
  constructor(p0: JavaObject<"java.io.File">);
  constructor(p0: string);
  /**
   * Close the temporary file and copy it over the real file. If any
   * exceptions have been thrown from this instance while this file was
   * written to, then an exception will be thrown. If the temporary file
   * throws an exception when closed, an exception will be thrown. Otherwise,
   * the following actions occur: (1) If the target file exists, it is renamed
   * to a temporary file name. (2) The temporary file is renamed to the target
   * file. (3) The original, now renamed, file is deleted. If the deletion
   * fails, another attempt is made when the VM exits.
   */
  close(): void;
  write(p0: number): void;
  flush(): void;
  write(p0: number[]): void;
  write(p0: number[], p1: number, p2: number): void;
}
declare type JavaType_ca_cgjennings_io_BackingOutputStream = BackingOutputStream;

/**
 * A utility class for working with Base64 encoding.
 * 
 * 
 * <p>
 * This is based on public domain code written by
 * <a href="http://iharder.net/base64">Robert Harder</a>. The main change is
 * that the inner classes have been renamed, mainly because my IDE wants to add
 * imports for them whenever I use an InputStream or OutputStream. Since this
 * refactoring might cause conflicts with other code that also uses this class,
 * this version has been moved to a different package.
 */
declare class Base64 {
  /**
   * No options specified. Value is zero.
   */
  static readonly NO_OPTIONS: number;
  /**
   * Specify encoding in first bit. Value is one.
   */
  static readonly ENCODE: number;
  /**
   * Specify decoding in first bit. Value is zero.
   */
  static readonly DECODE: number;
  /**
   * Specify that data should be gzip-compressed in second bit. Value is two.
   */
  static readonly GZIP: number;
  /**
   * Specify that gzipped data should <em>not</em> be automatically gunzipped.
   */
  static readonly DONT_GUNZIP: number;
  /**
   * Do break lines when encoding. Value is 8.
   */
  static readonly DO_BREAK_LINES: number;
  /**
   * Encode using Base64-like encoding that is URL- and Filename-safe as
   * described in Section 4 of RFC3548:
   * <a href="http://www.faqs.org/rfcs/rfc3548.html">http://www.faqs.org/rfcs/rfc3548.html</a>.
   * It is important to note that data encoded this way is <em>not</em>
   * officially valid Base64, or at the very least should not be called Base64
   * without also specifying that it is was encoded using the URL- and
   * Filename-safe dialect.
   */
  static readonly URL_SAFE: number;
  /**
   * Performs Base64 encoding on the `raw` ByteBuffer, writing it to the
   * `encoded` ByteBuffer. This is an experimental feature. Currently it
   * does not pass along any options (such as `#DO_BREAK_LINES` or
   * `#GZIP`.
   */
  static encode(p0: JavaObject<"java.nio.ByteBuffer">, p1: JavaObject<"java.nio.ByteBuffer">): void;
  /**
   * Performs Base64 encoding on the `raw` ByteBuffer, writing it to the
   * `encoded` CharBuffer. This is an experimental feature. Currently it
   * does not pass along any options (such as `#DO_BREAK_LINES` or
   * `#GZIP`.
   */
  static encode(p0: JavaObject<"java.nio.ByteBuffer">, p1: JavaObject<"java.nio.CharBuffer">): void;
  /**
   * Serializes an object and returns the Base64-encoded version of that
   * serialized object.
   * 
   * The object is not GZip-compressed before being encoded.
   */
  static encodeObject(p0: JavaObject<"java.io.Serializable">): string;
  /**
   * Serializes an object and returns the Base64-encoded version of that
   * serialized object.
   * 
   * <p>
   * Example options:
   * 
   * <p>
   * Example: `encodeObject( myObj, Base64.GZIP )` or
   * <p>
   * Example:
   * `encodeObject( myObj, Base64.GZIP | Base64.DO_BREAK_LINES )`
   */
  static encodeObject(p0: JavaObject<"java.io.Serializable">, p1: number): string;
  /**
   * Encodes a byte array into Base64 notation. Does not GZip-compress data.
   */
  static encodeBytes(p0: number[]): string;
  /**
   * Encodes a byte array into Base64 notation.
   * <p>
   * Example options:
   * 
   * <p>
   * Example: `encodeBytes( myData, Base64.GZIP )` or
   * <p>
   * Example:
   * `encodeBytes( myData, Base64.GZIP | Base64.DO_BREAK_LINES )`
   * 
   * 
   * <p>
   * As of v 2.3, if there is an error with the GZIP stream, the method will
   * throw an java.io.IOException. <b>This is new to v2.3!</b>
   * In earlier versions, it just returned a null value, but in retrospect
   * that's a pretty poor way to handle it.</p>
   */
  static encodeBytes(p0: number[], p1: number): string;
  /**
   * Encodes a byte array into Base64 notation. Does not GZip-compress data.
   * 
   * <p>
   * As of v 2.3, if there is an error, the method will throw an
   * java.io.IOException. <b>This is new to v2.3!</b>
   * In earlier versions, it just returned a null value, but in retrospect
   * that's a pretty poor way to handle it.</p>
   */
  static encodeBytes(p0: number[], p1: number, p2: number): string;
  /**
   * Encodes a byte array into Base64 notation.
   * <p>
   * Example options:
   * 
   * <p>
   * Example: `encodeBytes( myData, Base64.GZIP )` or
   * <p>
   * Example:
   * `encodeBytes( myData, Base64.GZIP | Base64.DO_BREAK_LINES )`
   * 
   * 
   * <p>
   * As of v 2.3, if there is an error with the GZIP stream, the method will
   * throw an java.io.IOException. <b>This is new to v2.3!</b>
   * In earlier versions, it just returned a null value, but in retrospect
   * that's a pretty poor way to handle it.</p>
   */
  static encodeBytes(p0: number[], p1: number, p2: number, p3: number): string;
  /**
   * Similar to `#encodeBytes(byte[])` but returns a byte array instead
   * of instantiating a String. This is more efficient if you're working with
   * I/O streams and have large data sets to encode.
   */
  static encodeBytesToBytes(p0: number[]): number[];
  /**
   * Similar to `#encodeBytes(byte[], int, int, int)` but returns a byte
   * array instead of instantiating a String. This is more efficient if you're
   * working with I/O streams and have large data sets to encode.
   */
  static encodeBytesToBytes(p0: number[], p1: number, p2: number, p3: number): number[];
  /**
   * Low-level access to decoding ASCII characters in the form of a byte
   * array. <strong>Ignores GUNZIP option, if it's set.</strong> This is not
   * generally a recommended method, although it is used internally as part of
   * the decoding process. Special case: if len = 0, an empty array is
   * returned. Still, if you need more speed and reduced memory footprint (and
   * aren't gzipping), consider this method.
   */
  static decode(p0: number[]): number[];
  /**
   * Low-level access to decoding ASCII characters in the form of a byte
   * array. <strong>Ignores GUNZIP option, if it's set.</strong> This is not
   * generally a recommended method, although it is used internally as part of
   * the decoding process. Special case: if len = 0, an empty array is
   * returned. Still, if you need more speed and reduced memory footprint (and
   * aren't gzipping), consider this method.
   */
  static decode(p0: number[], p1: number, p2: number, p3: number): number[];
  /**
   * Decodes data from Base64 notation, automatically detecting
   * gzip-compressed data and decompressing it.
   */
  static decode(p0: string): number[];
  /**
   * Decodes data from Base64 notation, automatically detecting
   * gzip-compressed data and decompressing it.
   */
  static decode(p0: string, p1: number): number[];
  /**
   * Attempts to decode Base64 data and deserialize a Java Object within.
   * Returns <tt>null</tt> if there was an error.
   */
  static decodeToObject(p0: string): JavaObject<"java.lang.Object">;
  /**
   * Attempts to decode Base64 data and deserialize a Java Object within.
   * Returns <tt>null</tt> if there was an error. If <tt>loader</tt> is not
   * null, it will be the class loader used when deserializing.
   */
  static decodeToObject(p0: string, p1: number, p2: JavaObject<"java.lang.ClassLoader">): JavaObject<"java.lang.Object">;
  /**
   * Convenience method for encoding data to a file.
   * 
   * <p>
   * As of v 2.3, if there is a error, the method will throw an
   * java.io.IOException. <b>This is new to v2.3!</b>
   * In earlier versions, it just returned false, but in retrospect that's a
   * pretty poor way to handle it.</p>
   */
  static encodeToFile(p0: number[], p1: string): void;
  /**
   * Convenience method for decoding data to a file.
   * 
   * <p>
   * As of v 2.3, if there is a error, the method will throw an
   * java.io.IOException. <b>This is new to v2.3!</b>
   * In earlier versions, it just returned false, but in retrospect that's a
   * pretty poor way to handle it.</p>
   */
  static decodeToFile(p0: string, p1: string): void;
  /**
   * Convenience method for reading a base64-encoded file and decoding it.
   * 
   * <p>
   * As of v 2.3, if there is a error, the method will throw an
   * java.io.IOException. <b>This is new to v2.3!</b>
   * In earlier versions, it just returned false, but in retrospect that's a
   * pretty poor way to handle it.</p>
   */
  static decodeFromFile(p0: string): number[];
  /**
   * Convenience method for reading a binary file and base64-encoding it.
   * 
   * <p>
   * As of v 2.3, if there is a error, the method will throw an
   * java.io.IOException. <b>This is new to v2.3!</b>
   * In earlier versions, it just returned false, but in retrospect that's a
   * pretty poor way to handle it.</p>
   */
  static encodeFromFile(p0: string): string;
  /**
   * Reads <tt>infile</tt> and encodes it to <tt>outfile</tt>.
   */
  static encodeFileToFile(p0: string, p1: string): void;
  /**
   * Reads <tt>infile</tt> and decodes it to <tt>outfile</tt>.
   */
  static decodeFileToFile(p0: string, p1: string): void;
}
declare type JavaType_ca_cgjennings_io_Base64 = Base64;

/**
 * Provides some static helper methods that make it easier to enable features of
 * HTTP connections such as server-side compression.
 */
declare class ConnectionSupport {
  /**
   * Sets request properties on the connection that allow the server to send
   * compressed data.
   */
  static enableCompression(p0: JavaObject<"java.net.URLConnection">): void;
  /**
   * Returns a buffered input stream for the connection. Connects to the
   * server and obtains an input stream. If the server is sending compressed
   * data, the input stream will be wrapped in an appropriate decompressing
   * filter stream so that any compression is transparent to the client.
   * 
   * <p>
   * Although the returned stream is guaranteed to be buffered, it is not
   * guaranteed to be assignable to `BufferedInputStream`.
   */
  static openStream(p0: JavaObject<"java.net.URLConnection">, p1: number): JavaObject<"java.io.InputStream">;
}
declare type JavaType_ca_cgjennings_io_ConnectionSupport = ConnectionSupport;

/**
 * A transparent input stream filter that counts bytes that pass through it.
 */
declare class CountingInputStream {
  /**
   * Create a new counting filter that will count the bytes read through it
   * from `in`.
   */
  constructor(p0: JavaObject<"java.io.InputStream">);
  /**
   * Inherits the contract of the overridden method.
   */
  toString(): string;
  /**
   * Inherits the contract of the overridden method.
   */
  read(): number;
  /**
   * Inherits the contract of the overridden method.
   */
  read(p0: number[], p1: number, p2: number): number;
  /**
   * Returns the number of bytes read from this stream.
   */
  getBytesRead(): number;
}
declare type JavaType_ca_cgjennings_io_CountingInputStream = CountingInputStream;

/**
 * A buffered input stream reader that transparently converts escaped characters
 * into their original form. The escape sequences it recognizes are based on
 * those used in `.properties` files. All escape sequences begin with a
 * backslash (`\`). This can be followed by `r` (carriage return),
 * `n` (newline), `s` (space), `\` (a backslash), `#`
 * (hash), `!` (bang), or `uxxxx` (to encode any Unicode character;
 * `xxxx` are the 4 hex digits of a UTF-16 character).
 * 
 * <p>
 * Lines are trimmed of leading and trailing whitespace before being returned.
 * (Use escape characters to prevent this trimming.) A trimmed line that starts
 * with an unescaped # or ! character will be treated as a comment. The reader
 * will silently skip these lines.
 * 
 * <p>
 * If a line ends with a backslash, the following line will automatically be
 * merged with this line. For example, the following would be read in as a
 * single line:
 * 
 * 
 * <p>
 * The reader tracks the {@linkplain #getLineNumber() line number} of each line
 * as it is read in, for use in reporting errors. Line numbering starts at 1.
 */
declare class EscapedLineReader {
  /**
   * Creates a line reader using the specified reader and a default buffer
   * size.
   */
  constructor(p0: JavaObject<"java.io.Reader">);
  /**
   * Creates a line reader using the specified reader and buffer size.
   */
  constructor(p0: JavaObject<"java.io.Reader">, p1: number);
  /**
   * Creates a line reader for the specified input stream using a default
   * buffer size. The encoding is assumed to be ISO-8859-15.
   */
  constructor(p0: JavaObject<"java.io.InputStream">);
  /**
   * Creates a line reader for the specified input stream using a default
   * buffer size and the specified character set encoding.
   */
  constructor(p0: JavaObject<"java.io.InputStream">, p1: string);
  /**
   * Creates a line reader for the specified input stream using a default
   * buffer size and the specified character set encoding.
   */
  constructor(p0: JavaObject<"java.io.InputStream">, p1: JavaObject<"java.nio.charset.Charset">);
  /**
   * Creates a line reader that reads from the specified URL, using a default
   * buffer size and the ISO-8859-15 encoding.
   */
  constructor(p0: JavaObject<"java.net.URL">);
  /**
   * Creates a line reader for the specified URL using a default buffer size
   * and the specified character set encoding.
   */
  constructor(p0: JavaObject<"java.net.URL">, p1: string);
  /**
   * Creates a line reader that reads from the specified file, using a default
   * buffer size and the ISO-8859-15 encoding.
   */
  constructor(p0: JavaObject<"java.io.File">);
  /**
   * Creates a line reader that reads from the specified file, using a default
   * buffer size and the specified encoding.
   */
  constructor(p0: JavaObject<"java.io.File">, p1: string);
  /**
   * Returns the next logical line from the stream, or null if the end of the
   * stream has been reached.The next logical line may consist of several
   * "natural" lines in the original file.Natural lines are concatenated into
   * a single logical line when a backslash character occurs immediately
   * before the line separator between them. For example:
   * 
   * 
   * 
   * <p>
   * A backslash is also used to introduce escape sequences. The sequences \n,
   * \r, \t, and \f are replaced by a newline, return, tab, or formfeed
   * character, respectively. The sequence   (where 0000 is a sequence of
   * four hexadecimal digits) is replaced by the 16-bit Unicode character with
   * the specified value. A backslash followed by any other character
   * (including another backslash) is replaced by the following character,
   * effectively deleting the initial backslash.
   * <p>
   * Lines whose first non-whitespace character is '#' or '!' are considered
   * comments and will be skipped. If a line continuation backslash occurs
   * before a comment line, the first non-comment line that follows will be
   * concatenated to the continued line. If a line continuation backslash
   * occurs on a comment line, it is ignored. To include a comment character
   * as the first character of a non-comment line, escape it with a backslash.
   */
  readLine(): string;
  /**
   * Reads a [key,value] pair, skipping empty lines. This is a cover for
   * `readProperty( true )`.
   */
  readProperty(): string[];
  /**
   * Reads a [key,value] pair. This is done by reading a line as with
   * `#readLine` and then splitting the line into a key and value.
   * Splitting is performed by locating the first unescaped equals sign; text
   * prior to this point becomes the key while text after this point becomes
   * the value. The key and value are both trimmed before being returned. If
   * the line does not have an unescaped equals sign, then the entire line is
   * treated as the key and the value will be an empty string.
   */
  readProperty(p0: boolean): string[];
  /**
   * Reads all remaining lines as a series of [key, value] pairs and stores
   * them in the specified map.
   */
  readProperties(p0: JavaObject<"java.util.Map">): JavaObject<"java.util.Map">;
  /**
   * Return the next line which is not a comment and which contains
   * non-whitespace characters, or `null` if the end of the stream is
   * reached.
   */
  readNonemptyLine(): string;
  /**
   * If the reader has read past the first contiguous block of comment lines
   * in the stream, this method returns that comment block. Otherwise, it
   * returns `null`.
   */
  getFirstCommentBlock(): string;
  /**
   * Remove escape sequences from a line, if any. Returns null if the given
   * line is null. For a list of sequences and their effects, see
   * `#readLineUnescaped()`.
   */
  static unescapeLine(p0: string): string;
}
declare type JavaType_ca_cgjennings_io_EscapedLineReader = EscapedLineReader;

/**
 * A writer that complements `EscapedLineReader` by automatically escaping
 * characters in the lines that it writes. Long lines are wrapped and marked
 * with the line wrap escape (last character in line is backslash).
 */
declare class EscapedLineWriter {
  constructor(p0: JavaObject<"java.io.File">);
  constructor(p0: JavaObject<"java.io.File">, p1: string);
  constructor(p0: JavaObject<"java.io.OutputStream">);
  constructor(p0: JavaObject<"java.io.OutputStream">, p1: string);
  constructor(p0: JavaObject<"java.io.Writer">, p1: number);
  constructor(p0: JavaObject<"java.io.Writer">);
  /**
   * Returns `true` if Unicode escapes will be used.
   */
  isUnicodeEscaped(): boolean;
  /**
   * Sets whether uxxxx escapes should be used when writing characters outside
   * of the ISO-8859 encoding range. Default is `true`; can be set to
   * `false` if the output file can represent all unicode characters
   * directly (e.g., UTF-8).
   */
  setUnicodeEscaped(p0: boolean): void;
  /**
   * Writes a line to the output stream, escaping appropriate characters and
   * wrapping long lines by inserting line breaks prefixed by backslashes. The
   * line should not contain a trailing newline; calls to `#writeLine`,
   * `#writeComment`, and `#writeProperty` will automatically
   * insert line breaks.
   */
  writeLine(p0: string): void;
  /**
   * Writes one or more comment lines. The string will be divided into lines
   * at newline (\n) characters and each line will be prefixed with <tt>#
   * </tt>
   * and written to the file.
   */
  writeComment(p0: string): void;
  /**
   * Writes a key, value string pair with escaping and line breaking.
   */
  writeProperty(p0: string, p1: string): void;
  /**
   * Writes a collection of properties as key, value pairs with escaping and
   * line breaking.
   */
  writeProperties(p0: JavaObject<"java.util.Map">): void;
}
declare type JavaType_ca_cgjennings_io_EscapedLineWriter = EscapedLineWriter;

/**
 * This class provides static methods for encoding/decoding Unicode, newline,
 * return, and tab escapes using the same format as property files. The class
 * neither inserts nor removes the possible trailing backslash that indicates
 * that a line should be concatenated with the following line.
 * 
 * Valid escapeUnicode sequences consist of a backslash (\) followed by any of:
 */
declare class EscapedTextCodec {
  /**
   * Use Unicode escapes for characters outside of ISO8859-1.
   */
  static readonly UNICODE: number;
  /**
   * Escape spaces (just space characters, not other whitespace).
   */
  static readonly SPACE: number;
  /**
   * When spaces are escaped, this uses "\s" for space instead of "\ "; this
   * is not valid for .properties files, but for other types of files it
   * produces clearer output.
   */
  static readonly USE_S_ESCAPE: number;
  /**
   * Escape the key/value assignment characters '=' and ':'.
   */
  static readonly ASSIGNMENT: number;
  /**
   * Escape an initial '#' or '!'.
   */
  static readonly INITIAL_COMMENT: number;
  /**
   * Escape the <b>non-space</b> whitespace characters of newline, return,
   * tab, and form feed.
   */
  static readonly WHITESPACE: number;
  /**
   * Escape the back slash character.
   */
  static readonly BACKSLASH: number;
  /**
   * Tests whether a line of text ends with a line wrapping back slash. Some
   * file formats indicate that a long line is wrapped onto the next line by
   * ending the line with a back slash. This method will check for this
   * character. It correctly handles cases where the line actually ends in an
   * escaped back slash.
   */
  static isWrappedLine(p0: string): boolean;
  /**
   * Escape a string by inserting Unicode escapeUnicode sequences for
   * characters outside of the printable ISO 8859-1 range. This is equivalent
   * to `escapeUnicode(&nbsp;s, UNICODE&nbsp;)`. If no escapeUnicode
   * codes are inserted, the original input is returned. (If it is a
   * `String`, the same string is returned; otherwise it is converted to
   * a string by calling its `toString()` method.)
   */
  static escapeUnicode(p0: string): string;
  /**
   * Escape a string by inserting backslash escapeUnicode sequences similar to
   * the handling of escapes in `.properties` files. If no escapeUnicode
   * codes are inserted, the original input is returned. (If it is a
   * `String`, the same string is returned; otherwise it is converted to
   * a string by calling its `toString()` method.)
   * 
   * <p>
   * The set of characters to be escaped is controlled by `escapeFlags`,
   * which should be a binary or of some combination of null null null     `#ASSIGNMENT`, `#BACKSLASH`, `#INITIAL_COMMENT`,
   * `#SPACE`, `#USE_S_ESCAPE`, `#UNICODE`, and
   * `#WHITESPACE`. For example, the combination
   * `UNICODE|WHITESPACE|BACKSLASH` would produced escaped output
   * similar to a `.properties` file. If `escapeFlags` is zero,
   * the original input is returned.
   */
  static escape(p0: string, p1: number): string;
  /**
   * Returns a string with Unicode escapes converted to normal characters. If
   * the input does not contain any Unicode escapeUnicode sequences, it is
   * returned unchanged.
   */
  static unescapeUnicode(p0: string): string;
  /**
   * Returns a string equivalent to `s`, but with all escapeUnicode
   * sequences converted back to regular (unescaped) characters. If the input
   * does not contain any escapeUnicode sequences, it is returned unchanged.
   */
  static unescape(p0: string): string;
  static main(p0: string[]): void;
}
declare type JavaType_ca_cgjennings_io_EscapedTextCodec = EscapedTextCodec;

/**
 * A listener for file change events.
 */
declare interface FileChangeListener {
  /**
   * This method is called when a change is detected in a file being monitored
   * by a `FileChangeMonitor`. Note that this method will typically be
   * called from a different thread than the one that requested notification.
   */
  fileChanged(p0: JavaObject<"java.io.File">, p1: JavaObject<"ca.cgjennings.io.FileChangeMonitor.ChangeType">): void;
}
declare type JavaType_ca_cgjennings_io_FileChangeListener = FileChangeListener;

/**
 * Listeners that register a file with a `FileChangeMonitor` receive
 * notification when it changes.
 */
declare class FileChangeMonitor {
  /**
   * Creates a new file change monitor which is independent of the shared
   * instance. It is generally preferable to use the shared instance.
   */
  constructor();
  /**
   * Return a shared instance of `FileChangeMonitor`.
   */
  static getSharedInstance(): FileChangeMonitor;
  /**
   * Sets a hint describing how often files should be checked for changes by
   * default. Note that this class makes no guarantee about how it monitors
   * files for changes, so this value may have no effect.
   */
  static setDefaultCheckPeriod(p0: number): void;
  /**
   * Returns a hint describing how often files should be checked for changes
   * by default. Note that this class makes no guarantee about how it monitors
   * files for changes, so this value may have no effect. (It will only have
   * an effect if the class must poll the file system for changes, and even
   * then the exact delay between checks cannot be guaranteed.)
   */
  static getDefaultCheckPeriod(): number;
  /**
   * Removes all listeners being monitored and ends the monitoring thread.
   * Once a monitor has been disposed, it cannot have any more listeners
   * added. If this method is called on the shared instance, it will throw an
   * `UnsupportedOperationException`.
   */
  dispose(): void;
  /**
   * Begin monitoring a file for changes. Changes will cause the listener's
   * `FileChangeListener#fileChanged` method to be called.
   */
  addFileChangeListener(p0: FileChangeListener, p1: JavaObject<"java.io.File">): void;
  /**
   * Begin monitoring a file for changes. Changes will cause the listener's
   * `FileChangeListener#fileChanged` method to be called. The value of
   * `updatePeriod` is an approximate <i>maximum</i> delay, in
   * milliseconds, before a change in file state is detected. The monitor does
   * not guarantee that `updatePeriod` will be honoured. If
   * `listener` has already been registered to monitor `file`, the
   * existing monitor will be removed and it will be replaced by one with the
   * new `updatePeriod`. If the `updatePeriod` is 0, then the
   * monitor is not added (it is removed if it already exists).
   */
  addFileChangeListener(p0: FileChangeListener, p1: JavaObject<"java.io.File">, p2: number): void;
  /**
   * Stop monitoring a specific file registered with this listener. Note that
   * the listener might be called one more time after this method is called if
   * a file change was already being handled when the method was called.
   */
  removeFileChangeListener(p0: FileChangeListener, p1: JavaObject<"java.io.File">): void;
  /**
   * Stop monitoring all files that are registered with a listener. This is
   * more efficient than removing each file individually.
   */
  removeFileChangeListener(p0: FileChangeListener): void;
  /**
   * Remove all monitor tasks that are no longer valid because the listener
   * was garbage collected without removing itself. This may be done
   * automatically from time to time, but you can force it to occur at any
   * time by calling this method.
   */
  purge(): void;
}
declare type JavaType_ca_cgjennings_io_FileChangeMonitor = FileChangeMonitor;

/**
 * An abstract file filter that can be used with both file chooser APIs and
 * `File.listFiles`.
 */
declare class FileFilter {
  constructor();
  /**
   * Converts an I/O file filter into a dual filter that can be used for I/O
   * or for file choosers.
   */
  static adapt(p0: JavaObject<"java.io.FileFilter">, p1: string): FileFilter;
  /**
   * Converts an file chooser filter into a dual filter that can be used for
   * I/O or for file choosers.
   */
  static adapt(p0: JavaObject<"javax.swing.filechooser.FileFilter">): FileFilter;
}
declare type JavaType_ca_cgjennings_io_FileFilter = FileFilter;

/**
 * An I/O exception that is thrown by classes that process files in a specific
 * format when that format specification is violated. The message may contain
 * more information about the specific cause. The thrower may optionally mark
 * the location of the problem using a `long` value. If present, this will
 * become part of the message by appending a space and the text "[offset:
 * <i>n</i>]". (If the message is `null`, then this text will be used as
 * the message.)
 */
declare class InvalidFileFormatException {
  constructor(p0: JavaObject<"java.lang.Throwable">, p1: number);
  constructor(p0: string, p1: JavaObject<"java.lang.Throwable">, p2: number);
  constructor(p0: string, p1: number);
  constructor(p0: number);
  constructor(p0: JavaObject<"java.lang.Throwable">);
  constructor(p0: string, p1: JavaObject<"java.lang.Throwable">);
  constructor(p0: string);
  constructor();
}
declare type JavaType_ca_cgjennings_io_InvalidFileFormatException = InvalidFileFormatException;

/**
 * An exception that is thrown while reading a file when the file requires a
 * plug-in that is not installed.
 */
declare class MissingPluginException {
  /**
   * The name of the plug-in that isn't available.
   */
  constructor(p0: string);
  /**
   * This constructor is not intended for public use; the method is public to
   * cross a package barrier.
   */
  constructor(p0: string, p1: string);
}
declare type JavaType_ca_cgjennings_io_MissingPluginException = MissingPluginException;

/**
 * An exception that this thrown when you try to read an object that was written
 * with a newer file format than this version of Strange Eons knows how to
 * handle.
 */
declare class NewerVersionException {
  /**
   * Creates a new exception with a default message.
   */
  constructor();
  /**
   * Creates a new exception with the specified error message.
   */
  constructor(p0: string);
  /**
   * Throws a newer version exception if `currentVersion` is less than
   * `formatVersion`.
   */
  static check(p0: number, p1: number): void;
}
declare type JavaType_ca_cgjennings_io_NewerVersionException = NewerVersionException;

/**
 * An `ObjectInputStream` with additional features for Strange Eons. This
 * input stream includes special support for serializing images. It also
 * performs some transparent conversions to provide backwards compatibility with
 * previous releases.
 */
declare class SEObjectInputStream {
  constructor(p0: JavaObject<"java.io.InputStream">);
  /**
   * This is a convenience method that calls `readObject` and casts the
   * result to `String` before returning it.
   */
  readString(): string;
  /**
   * Reads an image from the stream that was previously written with
   * `SEObjectOutputStream#writeImage(java.awt.image.BufferedImage)`.
   */
  readImage(): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_ca_cgjennings_io_SEObjectInputStream = SEObjectInputStream;

/**
 * An `ObjectOutputStream` with additional features for Strange Eons. This
 * output stream includes special support for serializing images.
 */
declare class SEObjectOutputStream {
  constructor(p0: JavaObject<"java.io.OutputStream">);
  /**
   * Writes an image to the input stream using lossless compression.
   */
  writeImage(p0: JavaObject<"java.awt.image.BufferedImage">): void;
}
declare type JavaType_ca_cgjennings_io_SEObjectOutputStream = SEObjectOutputStream;

/**
 * Provides high-performance copying from input streams to output streams and
 * from readers to writers. This class is thread safe.
 */
declare class StreamPump {
  /**
   * Copy the bytes from one stream to another without closing either.
   */
  static copy(p0: JavaObject<"java.io.InputStream">, p1: JavaObject<"java.io.OutputStream">): void;
  /**
   * Reads an input stream until the end of the stream is reached. This is
   * typically used when the stream is being read for the side effects of one
   * or more stream filters attached to it, such as computing a CRC or hash
   * value.
   */
  static drain(p0: JavaObject<"java.io.InputStream">): void;
  /**
   * Copy the characters from a reader to a writer without closing either.
   */
  static copy(p0: JavaObject<"java.io.Reader">, p1: JavaObject<"java.io.Writer">): void;
  /**
   * Sets the buffer size, in bytes, used for copy operations. Any copy
   * operations that are currently in use will continue to use the old buffer
   * size, but all new copy operations after this method returns will use the
   * new buffer size. The default buffer size was chosen after experimentation
   * in a variety of conditions. Changing the buffer size is only recommended
   * if you intend to experimentally customize the buffer size to a particular
   * applicaiton.
   */
  static setBufferSize(p0: number): void;
  /**
   * Returns the current buffer size used for copy operations.
   */
  static getBufferSize(): number;
}
declare type JavaType_ca_cgjennings_io_StreamPump = StreamPump;

