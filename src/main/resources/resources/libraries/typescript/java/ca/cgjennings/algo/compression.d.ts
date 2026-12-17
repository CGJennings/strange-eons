// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * An abstract base class for `Compressor` implementations. Concrete
 * classes need only implement the following methods:<br>
 * java.io.OutputStream) and
 * <br> java.io.OutputStream)
 */
declare class AbstractCompressor {
  /**
   * Creates a compressor that defaults to the maximum compression level.
   */
  constructor();
  /**
   * Creates a compressor with the requested compression level.
   */
  constructor(p0: number);
  decompress(p0: JavaObject<"java.io.InputStream">, p1: JavaObject<"java.io.OutputStream">): void;
  compress(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">): void;
  compress(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">, p2: JavaObject<"ca.cgjennings.algo.ProgressListener">): void;
  decompress(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">): void;
  decompress(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">, p2: JavaObject<"ca.cgjennings.algo.ProgressListener">): void;
  getCompressionLevel(): number;
  setCompressionLevel(p0: number): void;
}
declare type JavaType_ca_cgjennings_algo_compression_AbstractCompressor = AbstractCompressor;

/**
 * A `Compressor` that implements the BZip2 compression algorithm.
 */
declare class BZip2Compressor {
  constructor();
  compress(p0: JavaObject<"java.io.InputStream">, p1: JavaObject<"java.io.OutputStream">): void;
  decompress(p0: JavaObject<"java.io.InputStream">, p1: JavaObject<"java.io.OutputStream">): void;
  compress(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">): void;
  filter(p0: JavaObject<"java.io.OutputStream">): JavaObject<"java.io.OutputStream">;
  filter(p0: JavaObject<"java.io.InputStream">): JavaObject<"java.io.InputStream">;
}
declare type JavaType_ca_cgjennings_algo_compression_BZip2Compressor = BZip2Compressor;

/**
 * A generic interface for simple compression and decompression of data streams
 * using various compression algorithms. In addition to supporting the filtered
 * stream model used in the Java I/O libraries, `Compressors` use a
 * pipe-style model in which data is transformed as it copied through from an
 * input stream to an output stream. This style is more convenient in many
 * applications.
 */
declare interface Compressor {
  /**
   * Sets the compression level for future compression operations. The
   * compression level is an integer between 0 and 9 inclusive that indicates
   * whether the compressor should favour low resource requirements (such as
   * CPU time and memory) or high compression ratios (9=maximum compression).
   * For some implementations, this value may have no effect.
   * 
   * <p>
   * Each compressor has its own default compression level chosen to balance
   * the amount of compression against the resources required to compress
   * and/or decompress the data. Setting the compression level higher than its
   * default may result in a sharp increase in resource use, particularly
   * during compression.
   */
  setCompressionLevel(p0: number): void;
  /**
   * Returns the current compression level.
   */
  getCompressionLevel(): number;
  /**
   * Reads the data from the input stream, compresses it, and writes it to the
   * output stream.
   */
  compress(p0: JavaObject<"java.io.InputStream">, p1: JavaObject<"java.io.OutputStream">): void;
  /**
   * Reads compressed data from the input stream, decompresses it, and writes
   * it to the output stream.
   */
  decompress(p0: JavaObject<"java.io.InputStream">, p1: JavaObject<"java.io.OutputStream">): void;
  /**
   * Compresses a file, writing the result to another file.
   */
  compress(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">): void;
  /**
   * Compresses a file, writing the result to another file.
   */
  compress(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">, p2: JavaObject<"ca.cgjennings.algo.ProgressListener">): void;
  /**
   * Decompresses a file, writing the result to another file.
   */
  decompress(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">): void;
  /**
   * Decompresses a file, writing the result to another file.
   */
  decompress(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">, p2: JavaObject<"ca.cgjennings.algo.ProgressListener">): void;
  /**
   * Returns an output stream that compresses data as it writes it to an
   * existing stream.
   */
  filter(p0: JavaObject<"java.io.OutputStream">): JavaObject<"java.io.OutputStream">;
  /**
   * Returns an input stream that reads decompresses data from a stream of
   * compressed data.
   */
  filter(p0: JavaObject<"java.io.InputStream">): JavaObject<"java.io.InputStream">;
}
declare type JavaType_ca_cgjennings_algo_compression_Compressor = Compressor;

/**
 * Compressor factory supports programmatic selection and creation of
 * `Compressor` instances. For example, it can return a compressor that is
 * suited to a particular file type.
 */
declare class CompressorFactory {
  static values(): CompressorFactory[];
  static valueOf(p0: string): CompressorFactory;
  /**
   * The deflate (GZIP with no header or footer) compressor factory.
   */
  static readonly DEFLATE: CompressorFactory;
  /**
   * The GZIP compressor factory.
   */
  static readonly GZIP: CompressorFactory;
  /**
   * The BZip2 compressor factory.
   */
  static readonly BZIP2: CompressorFactory;
  /**
   * The LZMA compressor factory.
   */
  static readonly LZMA: CompressorFactory;
  /**
   * Returns a `Compressor` for this algorithm.
   */
  getCompressor(): Compressor;
  /**
   * Returns the most common file extension for this algorithm.
   */
  getExtension(): string;
  /**
   * Returns an array of all known extensions for this algorithm.
   */
  getAllExtensions(): string[];
  /**
   * Returns `true` if one of this algorithm's extensions matches the
   * given name. If name contains a dot, then only the text after the final
   * dot is considered when matching extensions.
   */
  matchesExtension(p0: string): boolean;
  /**
   * Chooses a compressor for a specific application. The parameters allow you
   * to specify which performance aspects of the resulting compressor are most
   * important you, and returns a factory to suit your that satisfies
   */
  static choose(p0: boolean, p1: boolean, p2: boolean): CompressorFactory;
  /**
   * Returns a factory that matches a name, or `null` if no factory
   * matches. If name contains a dot, then only the text after the final dot
   * is considered when matching extensions.
   */
  static forExtension(p0: string): CompressorFactory;
}
declare type JavaType_ca_cgjennings_algo_compression_CompressorFactory = CompressorFactory;

/**
 * A `Compressor` that implements the deflate compression algorithm; this
 * is equivalent to GZIP but without the header and footer.
 */
declare class DeflateCompressor {
  constructor();
  compress(p0: JavaObject<"java.io.InputStream">, p1: JavaObject<"java.io.OutputStream">): void;
  filter(p0: JavaObject<"java.io.OutputStream">): JavaObject<"java.io.OutputStream">;
  filter(p0: JavaObject<"java.io.InputStream">): JavaObject<"java.io.InputStream">;
}
declare type JavaType_ca_cgjennings_algo_compression_DeflateCompressor = DeflateCompressor;

/**
 * A `Compressor` that implements GZIP compression; this is the deflate
 * compression algorithm with the header and footer expected by GZIP tools.
 */
declare class GZIPCompressor {
  constructor();
  compress(p0: JavaObject<"java.io.InputStream">, p1: JavaObject<"java.io.OutputStream">): void;
  filter(p0: JavaObject<"java.io.OutputStream">): JavaObject<"java.io.OutputStream">;
  filter(p0: JavaObject<"java.io.InputStream">): JavaObject<"java.io.InputStream">;
}
declare type JavaType_ca_cgjennings_algo_compression_GZIPCompressor = GZIPCompressor;

/**
 * A `Compressor` that writes a stream of LZMA2 compressed data.
 */
declare class LZMACompressor {
  /**
   * Creates a new LZMA compressor at a default compression level.
   */
  constructor();
  /**
   * Creates a new LZMA compressor with the requested compression level.
   */
  constructor(p0: number);
  compress(p0: JavaObject<"java.io.InputStream">, p1: JavaObject<"java.io.OutputStream">): void;
  filter(p0: JavaObject<"java.io.OutputStream">): JavaObject<"java.io.OutputStream">;
  filter(p0: JavaObject<"java.io.InputStream">): JavaObject<"java.io.InputStream">;
}
declare type JavaType_ca_cgjennings_algo_compression_LZMACompressor = LZMACompressor;

