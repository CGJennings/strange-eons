// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * Basic combinatoric mathematics support.
 */
declare class Combinatorics {
  /**
   * Returns <i>n</i>! as a `long` value. In order to fit within a
   * `long`, the value of `n` must not be greater than
   * `MAXIMUM_LONG_FACTORIAL`.
   */
  static factorial(p0: number): number;
  /**
   * Return P(<i>n</i>, <i>r</i>), the number of lists of size `r` that
   * can be created from a set of `n` objects. Since this method counts
   * the number of unique <i>lists</i>, the order in which the elements are
   * selected is important. For example, the selection (1,2,3) and the
   * selection (3,1,2) are both counted by this method. In order to fit within
   * a `long`, the value of `n` must not be greater than
   * `MAXIMUM_LONG_FACTORIAL`.
   * <p>
   * <b>Example:</b> The set {1,2,3} contains 3 elements. If we construct
   * every possible list of length 2 that is composed of elements from that
   * set, we would find that there are 6 possibilities:<br>
   * (1,2), (1,3), (2,1), (2,3), (3,1) and (3,2)
   * <p>
   * Hence, `permutations( 3, 2 )` would return 6.
   */
  static permutations(p0: number, p1: number): number;
  /**
   * Return C(<i>n</i>, <i>r</i>), the number of sets of size `r` that
   * can be created from a set of `n` objects. Since this method counts
   * the number of unique <i>sets</i>, the order in which the elements are
   * selected is not important. For example, the selection (1,2,3) and the
   * selection (3,1,2) would only be counted once by this method. In order to
   * fit within a `long`, the value of `n` must not be greater
   * than `MAXIMUM_LONG_FACTORIAL`.
   * <p>
   * <b>Example:</b> The set {1,2,3} contains 3 elements. If we construct
   * every possible set of length 2 that is composed of elements from that
   * set, we would find that there are 3 possibilities:<br>
   * {1,2}, {1,3}, {2,3}
   * <p>
   * Hence, `combinations( 3, 2 )` would return 3.
   */
  static combinations(p0: number, p1: number): number;
  /**
   * Returns the probability that out of `trials` attempts, a test that
   * has a `pSuccess` probability of succeeding on each attempt will
   * succeed <i>exactly</i> `successes` times. For example, the
   * probability of rolling 10 dice and having exactly 2 of those dice land on
   * 6 is `probabilityMass( 2, 10, 1/6d )` (about 0.29).
   */
  static probabilityMass(p0: number, p1: number, p2: number): number;
  /**
   * Returns the probability that out of `trials` attempts, a test that
   * has a `pSuccess` probability of succeeding on each attempt will
   * succeed <i>at most</i> `successes` times. For example, the
   * probability of rolling 10 dice and having at most 2 of those dice land on
   * 6 is `cumulativeDistribution( 2, 10, 1/6d )` (about 0.78).
   */
  static cumulativeDistribution(p0: number, p1: number, p2: number): number;
  /**
   * Returns the probability that out of `trials` attempts, a test that
   * has a `pSuccess` probability of succeeding on each attempt will
   * succeed <i>at least</i> `successes` times. For example, the
   * probability of rolling 10 dice and having at least 2 of those dice land
   * on 6 is `upperCumulativeDistribution( 2, 10, 1/6d )` (about 0.52).
   * <p>
   * Mathematically, this value can be computed as:<br>
   * `upperCumulativeDistribution(s,t,p) = probabilityMass(s,t,p) + 1-cumulativeDistribution(s,t,p)`
   * <p>
   * Note that this method may not compute the value in exactly this way, and
   * so may return a slightly different result if comprared to the above.
   */
  static upperCumulativeDistribution(p0: number, p1: number, p2: number): number;
}
declare type JavaType_ca_cgjennings_math_Combinatorics = Combinatorics;

/**
 * An interface implemented by classes that can be used as numerical functions
 * with arity 1.
 */
declare interface Fn {
  /**
   * Computes the value of the function.
   */
  f(p0: number): number;
  /**
   * A function that returns the input value unchanged.
   */
  readonly IDENTITY: Fn;
}
declare type JavaType_ca_cgjennings_math_Fn = Fn;

/**
 * Interpolate or clamp within a range of values.
 */
declare class Interpolation {
  /**
   * Return a linear interpolation between two double values.
   */
  static lerp(p0: number, p1: number, p2: number): number;
  /**
   * Returns a {@linkplain Fn function} that performs linear interpolation.
   */
  static createLerpFunction(p0: number, p1: number): Fn;
  /**
   * Return a linear interpolation between two float values.
   */
  static lerp(p0: number, p1: number, p2: number): number;
  /**
   * Return a linear interpolation between two int values.
   */
  static lerp(p0: number, p1: number, p2: number): number;
  /**
   * Maps a position in one range of double values to another range. This is
   * the same as using `#lerp` to interpolate between low2 and high2,
   * except that the ratio between the two is determined from the ratio of
   * position between low1 and high1. (So if position is half way between low1
   * and high1, this is the same as calling `lerp( 0.5, low2, high2 )`.
   */
  static map(p0: number, p1: number, p2: number, p3: number, p4: number): number;
  /**
   * Returns a {@linkplain Fn function} that maps the input x value from the
   * range (low1, high1) to (low2, high2).
   */
  static createMapFunction(p0: number, p1: number, p2: number, p3: number): Fn;
  /**
   * Maps a position in one range of float values to another range. This is
   * the same as using `#lerp` to interpolate between low2 and high2,
   * except that the ratio between the two is determined from the ratio of
   * position between low1 and high1. (So if position is half way between low1
   * and high1, this is the same as calling `lerp( 0.5, low2, high2 )`.
   */
  static map(p0: number, p1: number, p2: number, p3: number, p4: number): number;
  /**
   * Maps a position in one range of integer values to another range. This is
   * the same as using `#lerp` to interpolate between low2 and high2,
   * except that the ratio between the two is determined from the ratio of
   * position between low1 and high1. (So if position is half way between low1
   * and high1, this is the same as calling `lerp( 0.5, low2, high2 )`.
   */
  static map(p0: number, p1: number, p2: number, p3: number, p4: number): number;
  /**
   * Clamp a double value to fall within a range from low to high. Values less
   * than low will be increased to low, values greater than high will be
   * reduced to high, and other values will be returned unchanged.
   */
  static clamp(p0: number, p1: number, p2: number): number;
  /**
   * Clamp a float value to fall within a range from low to high. Values less
   * than low will be increased to low, values greater than high will be
   * reduced to high, and other values will be returned unchanged.
   */
  static clamp(p0: number, p1: number, p2: number): number;
  /**
   * Clamp an integer value to fall within a range from low to high. Values
   * less than low will be increased to low, values greater than high will be
   * reduced to high, and other values will be returned unchanged.
   */
  static clamp(p0: number, p1: number, p2: number): number;
}
declare type JavaType_ca_cgjennings_math_Interpolation = Interpolation;

/**
 * An interface implemented by univariate polynomials, i.e., polynomials in one
 * variable.
 */
declare interface UnivariatePolynomial {
  /**
   * Returns the number of coefficients for this polynomial. This is not the
   * same as the degree, since the high coefficients may be zero; it simply
   * indicates the highest currently possible coefficient in this
   * implementation.
   */
  getNumCoefficients(): number;
  /**
   * Returns the n<sup>th</sup> coefficient for this polynomial.
   */
  getCoefficient(p0: number): number;
}
declare type JavaType_ca_cgjennings_math_UnivariatePolynomial = UnivariatePolynomial;

