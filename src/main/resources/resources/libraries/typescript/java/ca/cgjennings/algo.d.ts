// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * A generic exception that can be thrown to indicate that the user has
 * cancelled an ongoing operation. In general, this should not be thought of as
 * an exceptional circumstance. However, it is sometimes the case that handling
 * this case as an exception results in significantly simpler and easier-to-read
 * code. Indicating this state using an exception can also be useful when the
 * code must pass through a third-party API (which provides no other means to
 * flag the state or perform appropriate cleanup).
 */
declare class CancelledOperationException {
  /**
   * Constructs a new exception with `null` as its detail message.
   */
  constructor();
  /**
   * Constructs a new exception with the specified message.
   */
  constructor(p0: string);
  /**
   * Constructs a new exception with the specified message and cause.
   */
  constructor(p0: string, p1: JavaObject<"java.lang.Throwable">);
  /**
   * Constructs a new exception with a `null` message and the specified
   * cause.
   */
  constructor(p0: JavaObject<"java.lang.Throwable">);
}
declare type JavaType_ca_cgjennings_algo_CancelledOperationException = CancelledOperationException;

/**
 * Represents the relation of dependency by allowing implementing classes to
 * specify the set of objects that they directly depend upon. (These objects may
 * in turn depend upon other objects, recursively, so that an object may have
 * both direct and indirect dependencies.)
 */
declare interface DependencyRelation {
  /**
   * Returns a set of objects that this object depends upon. If this object
   * does not depend on any objects, it is allowed to return either
   * `null` or an empty set.
   */
  getDependants(): JavaObject<"java.util.Set">;
}
declare type JavaType_ca_cgjennings_algo_DependencyRelation = DependencyRelation;

/**
 * A generic implementation of the diff algorithm. This algorithm describes the
 * changes needed to convert one sequence of objects into another. It is most
 * commonly used to determine the changes between two text files by comparing
 * their lines.
 * 
 * <p>
 * The algorithm is used in combination with a `DiffListener`. The
 * listener's methods will be called in the order of the original sequence and
 * will describe a combined version of both the original and changed sequences,
 * with insertions and deletions at the appropriate points in order to describe
 * the actions that would covert the original sequence to the new sequence in
 * the minimal number of steps.
 */
declare class Diff {
  /**
   * Create a new `Diff` instance that uses a default listener that is
   * useful for diagnostic purposes. For each element in the combined
   * collection, this listener prints to the output stream one of the
   * following followed by the string value of the element in question:
   * <dl>
   * <dt>">&nbsp;"<dd>this element must be inserted
   * <dt>"X&nbsp;"<dd>this element must be deleted
   * <dt>"&nbsp;&nbsp;"<dd>this element is unchanged
   * </dl>
   * 
   * This listener prints the string value of each element from the combined
   * collection
   */
  constructor();
  /**
   * A diff engine that posts differences to the specified listener.
   */
  constructor(p0: DiffListener);
  /**
   * Determine the difference between the original and changed element
   * sequences, posting them to the listener supplied at construction.
   */
  findChanges(p0: JavaObject<"java.lang.Object">[], p1: JavaObject<"java.lang.Object">[]): void;
  /**
   * The method used to compare two entries for equality. The default
   * implementation is equivalent to:
   */
  equal(p0: JavaObject<"java.lang.Object">, p1: JavaObject<"java.lang.Object">, p2: number, p3: number): boolean;
}
declare type JavaType_ca_cgjennings_algo_Diff = Diff;

/**
 * A listener that receives results from the `Diff` algorithm.
 */
declare interface DiffListener {
  /**
   * Called to indicate that an element was copied without change from the
   * original to the changed sequence.
   */
  unchanged(p0: JavaObject<"java.lang.Object">[], p1: JavaObject<"java.lang.Object">[], p2: number, p3: JavaObject<"java.lang.Object">): void;
  /**
   * Called to indicate that an element has been inserted to create the
   * changed sequence.
   */
  inserted(p0: JavaObject<"java.lang.Object">[], p1: JavaObject<"java.lang.Object">[], p2: number, p3: JavaObject<"java.lang.Object">): void;
  /**
   * Called to indicate that an element has been removed to create the changed
   * sequence.
   */
  removed(p0: JavaObject<"java.lang.Object">[], p1: JavaObject<"java.lang.Object">[], p2: number, p3: JavaObject<"java.lang.Object">): void;
}
declare type JavaType_ca_cgjennings_algo_DiffListener = DiffListener;

/**
 * An exception thrown when an algorithm that operates on a graph fails because
 * the graph contains a cycle.
 */
declare class GraphCycleException {
  /**
   * Creates a new exception for a detected cycle in a graph.
   */
  constructor(p0: string, p1: JavaObject<"java.util.Collection">);
  /**
   * Returns a collection of the objects involved in the cycle, as passed to
   * the constructor.
   */
  getCycleMembers(): JavaObject<"java.util.Collection">;
}
declare type JavaType_ca_cgjennings_algo_GraphCycleException = GraphCycleException;

/**
 * A `MonitoredAlgorithm` is an algorithm that can report on its progress
 * as it completes. It supports a single listener (although that listener can
 * chain to other listeners if needed) that will be notified as the algorithm
 * progresses.
 */
declare interface MonitoredAlgorithm {
  /**
   * Sets the progress listener that will listen for progress on this
   * algorithm, replacing the existing listener (if any). A listener should
   * only be set before the algorithm begins executing, not while it is
   * already in progress.
   */
  setProgressListener(p0: ProgressListener): ProgressListener;
}
declare type JavaType_ca_cgjennings_algo_MonitoredAlgorithm = MonitoredAlgorithm;

/**
 * An input stream that can be monitored using a `ProgressListener`. This
 * is similar to a `ProgressMonitorInputStream`, except that it is more
 * flexible in how the progress updates are used.
 */
declare class MonitoredInputStream {
  /**
   * Creates a new monitored input stream. The size of the incoming input
   * stream will be estimated automatically.
   */
  constructor(p0: ProgressListener, p1: JavaObject<"java.io.InputStream">);
  /**
   * Creates a new monitored input stream.
   */
  constructor(p0: ProgressListener, p1: number, p2: JavaObject<"java.io.InputStream">);
  /**
   * Creates a new monitored input stream that reads from a file.
   */
  constructor(p0: ProgressListener, p1: JavaObject<"java.io.File">);
  /**
   * Overrides `FilterInputStream.read` to update progress after the
   * read.
   */
  read(): number;
  /**
   * Overrides `FilterInputStream.read` to update progress after the
   * read.
   */
  read(p0: number[]): number;
  /**
   * Overrides `FilterInputStream.read` to update progress after the
   * read.
   */
  read(p0: number[], p1: number, p2: number): number;
  /**
   * Overrides `FilterInputStream.skip` to update progress after the
   * skip.
   */
  skip(p0: number): number;
  /**
   * Overrides `FilterInputStream.reset` to reset progress listener as
   * well as the stream.
   */
  reset(): void;
}
declare type JavaType_ca_cgjennings_algo_MonitoredInputStream = MonitoredInputStream;

/**
 * A progress listener that safely updates a progress bar from any thread.
 */
declare class ProgressBarAdapter {
  /**
   * Creates a new progress bar adapter that listens for progress updates and
   * updates the specified progress bar accordingly.
   */
  constructor(p0: JavaObject<"javax.swing.JProgressBar">);
  progressUpdate(p0: JavaObject<"java.lang.Object">, p1: number): boolean;
}
declare type JavaType_ca_cgjennings_algo_ProgressBarAdapter = ProgressBarAdapter;

/**
 * A helper class for creating `MonitoredAlgorithm`s.
 */
declare class ProgressHelper {
  /**
   * Creates a new helper with no listener that will report itself as the
   * event source.
   */
  constructor();
  /**
   * Creates a new helper with the specified source and listener.
   */
  constructor(p0: JavaObject<"java.lang.Object">, p1: ProgressListener);
  /**
   * Creates a new helper with the specified source, listener, and step count.
   */
  constructor(p0: JavaObject<"java.lang.Object">, p1: ProgressListener, p2: number);
  /**
   * Sets the progress listener that will listen for progress on this
   * algorithm, replacing the existing listener (if any). A listener should
   * only be set before the algorithm begins executing, not while it is
   * already in progress.
   */
  setProgressListener(p0: ProgressListener): ProgressListener;
  /**
   * Returns the source reported by listener events.
   */
  getSource(): JavaObject<"java.lang.Object">;
  /**
   * Sets the object that will be reported as the source of listener events.
   * The default source is `this`, which is suitable if the algorithm
   * subclasses this class.
   */
  setSource(p0: JavaObject<"java.lang.Object">): void;
  /**
   * Sets the number of steps required to complete the algorithm and resets
   * the currently completed number of steps to 0. If the algorithm is
   * multithreaded, this should be called before the threads begin executing.
   */
  setStepCount(p0: number): void;
  /**
   * Resets the number of completed steps. If the algorithm is multithreaded,
   * this should be called before (or after) the threads start (or finish)
   * executing.
   */
  resetProgress(): void;
  /**
   * Called when progress has been made to update the progress listener, if
   * any. The listener will receive a new progress event if at least 100 ms
   * have passed since the last event was fired.
   */
  setCompletedSteps(p0: number): void;
  /**
   * Called when progress has been made to update the progress listener, if
   * any. This method adds to the current total number of completed steps
   * rather than setting an explicit total, and so is suited to use with
   * multithreaded algorithms. The listener will receive a new progress event
   * if at least 100 ms have passed since the last event was fired.
   */
  addCompletedSteps(p0: number): void;
}
declare type JavaType_ca_cgjennings_algo_ProgressHelper = ProgressHelper;

/**
 * An interface implemented by classes that wish to listen to a
 * `MonitoredAlgorithm` to be notified when progress is made.
 */
declare interface ProgressListener {
  /**
   * Called to indicate that an algorithm has made progress towards
   * completion. If the listener returns `true`, it is a hint that the
   * operation should be cancelled if possible.
   */
  progressUpdate(p0: JavaObject<"java.lang.Object">, p1: number): boolean;
}
declare type JavaType_ca_cgjennings_algo_ProgressListener = ProgressListener;

/**
 * An adapter that can be wrapped around a progress listener to scale the update
 * messages it receives to a certain range.
 */
declare class ProgressRangeAdapter {
  /**
   * Creates a new range adapter. The input progress range of 0..1 will be
   * mapped to the range `rangeLow`..`rangeHigh` before passing
   * the progress message on to the adaptee.
   */
  constructor(p0: number, p1: number, p2: ProgressListener);
  progressUpdate(p0: JavaObject<"java.lang.Object">, p1: number): boolean;
}
declare type JavaType_ca_cgjennings_algo_ProgressRangeAdapter = ProgressRangeAdapter;

/**
 * Simplifies running an algorithm in parallel on multiple CPUs (or CPU cores).
 * Like the fork-join model, it is used to break a problem into independent
 * subproblems, the results of which are combined to produce a final result.
 * Unlike the fork-join model, the split-join model only splits the problem up
 * one time, whereas fork-join repeats the split recursively. The split-join
 * model thus avoids some of the overhead of subproblem creation, but is more
 * sensitive to having its performance degraded by a rate-limiting subproblem.
 * The split-join model is typically more efficient than fork-join when the
 * following conditions hold:
 * <ol>
 * <li> All of the computational units have similar performance characteristics
 * (multi-core CPUs, for example).
 * <li> The problem is CPU-bound so that performance is predictable.
 * <li> The problem can be broken down in roughly equal subproblems, each with
 * the same computational complexity. (Or, more generally, each subproblem can
 * be expected to complete in roughly the same amount of time.)
 * </ol>
 * 
 * <p>
 * A typical pattern for using `SplitJoin` is as follows:
 * <ol>
 * <li>Obtain one of the available shared instances using
 * `#getInstance()`.
 * <li>Call that instance's `#getIdealSplitCount()` to determine the
 * number of subproblems to create.
 * <li>Create an array or collection or Runnables or Callables, each of which
 * will complete one subproblem.
 * <li>Use one of the `run` or `evaluate` methods to complete the
 * subproblems (in parallel if possible). This will return when all of the
 * subproblems have been completed.
 * <li>If necessary, combine the results of the subproblems.
 * </ol>
 */
declare class SplitJoin {
  /**
   * Returns a `SplitJoin` instance suited to the platform.
   */
  static getInstance(): SplitJoin;
  /**
   * Returns a new `SplitJoin` instance suited to the platform. This
   * instance is guaranteed not to be shared.
   */
  static createInstance(): SplitJoin;
  /**
   * Returns a new `SplitJoin` instance that will use the specified
   * number of threads. This instance is guaranteed not to be shared, and is
   * guaranteed to employ up to the specified number of threads (depending on
   * the number of subproblems).
   */
  static createInstance(p0: number): SplitJoin;
  /**
   * Submits an array of subproblems for completion. The subproblems will not
   * return a result; if a return value is required for the join stage, submit
   * <b>Callable</b>s instead.
   */
  run(p0: JavaObject<"java.lang.Runnable">[]): void;
  /**
   * Submits a collection of subproblems for completion. The subproblems will
   * not return a result; if a return value is required for the join stage,
   * submit
   * <b>Callables</b> instead.
   */
  run(p0: JavaObject<"java.util.Collection">): void;
  /**
   * Submits subproblems for completion. Each subproblem is a callable that
   * returns a value of type V. The return values of each subproblem will be
   * returned in an array (in the same order as the subproblems).
   */
  evaluate(p0: JavaObject<"java.util.Collection">): JavaObject<"java.util.List">;
  /**
   * Submits subproblems as if by `run( subproblems )`. However, if one
   * of the subproblems throws an exception, it will be thrown as an unchecked
   * `RuntimeException`.
   */
  runUnchecked(p0: JavaObject<"java.lang.Runnable">[]): void;
  /**
   * Submits subproblems as if by `run( subproblems )`. However, if one
   * of the subproblems throws an exception, it will be thrown as an unchecked
   * `RuntimeException`.
   */
  runUnchecked(p0: JavaObject<"java.util.Collection">): void;
  /**
   * Submits subproblems as if by `evaluate( subproblems )`. However, if
   * one of the subproblems throws an exception, it will be thrown as an
   * unchecked `RuntimeException`.
   */
  evaluateUnchecked(p0: JavaObject<"java.util.Collection">): JavaObject<"java.util.List">;
  /**
   * Runs a `task`. The task may be run in another thread, in which case
   * this method <i>will not wait</i> for the task to complete. The purpose of
   * this method is to reuse a thread that would normally have been used for
   * split-join tasks instead of creating a new `Thread` yourself. If
   * there is an idle split-join thread available, then this method generally
   * has lower overhead than creating a new thread.
   */
  execute(p0: JavaObject<"java.lang.Runnable">): void;
  /**
   * Provides a hint to this instance that it will no longer be used. Calling
   * this is not required, but may free up resources sooner than not calling
   * it would. The effect of continuing to use this `SplitJoin` after
   * disposing of it is undefined.
   */
  dispose(): void;
  /**
   * Returns the ideal number of evenly divided subproblems to break problems
   * into. (Since the `SplitJoin` is unaware of the nature of the
   * problem being solved, it cannot guarantee the accuracy of this value.
   * However, if each subproblem performs the same amount of work, the
   * returned value should be close to the ideal value.)
   */
  getIdealSplitCount(): number;
  /**
   * Sets a hint as to whether the creation of higher than normal priority
   * threads is allowed. If `true`, then `SplitJoin` instances
   * <i>may try</i> to creates threads with above average priority. Note that
   * even if enabled, this is not guaranteed to have an effect.
   */
  static setHighPriorityThreadHint(p0: boolean): void;
  /**
   * Returns the value of a hint that indicates whether SplitJoins are allowed
   * to create higher than normal priority threads.
   */
  static getHighPriorityThreadHint(): boolean;
  /**
   * Sets a hint as to whether to allow parallel execution of subproblems.
   * This may be useful during debugging or to work around any hardware- or
   * platform-specific issues that appear (such as CPU overheating). When set
   * to `false`, future calls to `#getInstance()` or
   * `#createInstance()`
   * <i>that create a new instance rather than share an existing one</i>
   * will return a `SplitJoin` implementation that executes subproblems
   * serially in the calling thread. To guarantee that all `SplitJoin`
   * instances run serially, this must value must be set before the first call
   * to `#getInstance()`.
   */
  static setParallelExecutionEnabled(p0: boolean): void;
}
declare type JavaType_ca_cgjennings_algo_SplitJoin = SplitJoin;

/**
 * Retry an action in the UI thread after a delay, with random staggering
 * to prevent multiple simultaneous
 */
declare class StaggeredDelay {
  static then(p0: JavaObject<"java.lang.Runnable">): void;
  static then(p0: number, p1: JavaObject<"java.lang.Runnable">): void;
  static then(p0: number, p1: number, p2: JavaObject<"java.lang.Runnable">): void;
}
declare type JavaType_ca_cgjennings_algo_StaggeredDelay = StaggeredDelay;

/**
 * A searchable reverse index of the words contained in a set of documents. Each
 * document is represented by a string (such as a URL) that identifies it. Given
 * a query, the index returns the set of IDs whose documents match the query. A
 * `TextIndex` is not constructed directly; the index data is generated as
 * a separate step and stored in a file, and the `TextIndex` instance is
 * created from that file.
 */
declare class TextIndex {
  /**
   * Creates a text index from the specified file.
   */
  static read(p0: JavaObject<"java.io.File">): TextIndex;
  /**
   * Creates a text index from the file at the specified URL.
   */
  static read(p0: JavaObject<"java.net.URL">): TextIndex;
  /**
   * Creates a text index from a stream.
   */
  static read(p0: JavaObject<"java.io.InputStream">): TextIndex;
  /**
   * An iterator over the index words.
   */
  iterator(): JavaObject<"java.util.Iterator">;
}
declare type JavaType_ca_cgjennings_algo_TextIndex = TextIndex;

/**
 * Creates a file that can be used to create a `TextIndex` by indexing the
 * contents of a number of source texts. The indexer uses a `TextMapper`
 * to locate source texts from a set of identifiers. The resulting index
 */
declare class TextIndexer {
  /**
   * Creates a new text indexer.
   */
  constructor();
  /**
   * Returns the text mapper used to map source identifiers to texts.
   */
  getTextMapper(): JavaObject<"ca.cgjennings.algo.TextIndexer.TextMapper">;
  /**
   * Sets the text mapper used to map source identifiers to texts.
   */
  setTextMapper(p0: JavaObject<"ca.cgjennings.algo.TextIndexer.TextMapper">): void;
  /**
   * Returns the break iterator used to split the document into words. Each
   * word will become a searchable word in the index entry unless it is on the
   * stop word list.
   */
  getBreakIterator(): JavaObject<"java.text.BreakIterator">;
  /**
   * Sets the break iterator used to split the document into words.
   */
  setBreakIterator(p0: JavaObject<"java.text.BreakIterator">): void;
  setProgressListener(p0: ProgressListener): ProgressListener;
  /**
   * Generates a `TextIndex` in memory. This has a similar effect to
   * writing the index to a file and then immediately creating a
   * `TextIndex` instance from the file, but without actually creating
   * the file.
   */
  makeIndex(p0: JavaObject<"java.util.Collection">): TextIndex;
  /**
   * Creates an index for a collection of sources, writing that index to a
   * file.
   */
  write(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.util.Collection">): void;
  /**
   * Creates an index for a collection of sources, writing that index to a
   * stream.
   */
  write(p0: JavaObject<"java.io.OutputStream">, p1: JavaObject<"java.util.Collection">): void;
  /**
   * A convenience method that creates an index using the default
   * configuration.
   */
  static createIndex(p0: JavaObject<"java.io.File">, p1: string[], p2: string[]): void;
}
declare type JavaType_ca_cgjennings_algo_TextIndexer = TextIndexer;

/**
 * A topological sorter produces an ordering that respects the requirement
 * relationships of a collection of objects. For example, suppose that you are
 * taking courses in school, and some courses are prerequisites for other
 * courses. (To take course X, you must first have taken all of the courses that
 * are its prerequisites.) A topological sorter would produce an ordering such
 * that, if you took the courses in that order, all of the prerequisites would
 * be satisfied.
 * 
 * <p>
 * To create such an order, it is necessary that the dependency graph be
 * acyclic. That is, you cannot have a situation where A depends on B and B also
 * depends on A, directly or indirectly. For example, if A depends on B and C
 * and C depends on D and D depends on A, then there is a cycle A \u2192 C \u2192
 * D \u2192 A. Attempting to sort a collection containing a cycle
 * will throw an exception.
 */
declare class TopologicalSorter {
  constructor();
  /**
   * Returns `true` if this sorter will assume that all required
   * elements are present in all collections that are to be sorted.
   */
  isAllPresent(): boolean;
  /**
   * Sets whether this sorter will assume that all possible elements are
   * included in collections that it sorts. Setting this to `true` makes
   * a guarantee that when sorting a collection, for all elements E in the
   * collection, if E depends on F then F is also in the collection. In other
   * words, everything that is required is already included in the collection
   * passed to `#topSort`. Setting this to `true` may result in
   * more efficient sorting, but if it is set to `true` when the
   * condition does not hold then the sorted output will be incomplete.
   * 
   * <p>
   * When this is set to `false`, the sorter will detect the presence of
   * required objects that were not part of the original collection and
   * include them in the sorted output. Thus, the size of the sorted list may
   * be larger than that of the unsorted list. A useful side effect of this
   * feature is that if a single element is sorted, the result will be a list
   * of all of the elements that are required (directly or indirectly) by that
   * element.
   */
  setAllPresent(p0: boolean): void;
  /**
   * If `true`, then the sort order will also be ordered according to a
   * lexicographic sort.
   */
  isLexicographicallySorted(): boolean;
  /**
   * Sets whether collections will also be lexicographically sorted. When set
   * to `true`, then at any point in the sorted list, the element at
   * that position is the one that is lexicographically least of all of the
   * elements that could be placed there without violating the topological
   * ordering. For example, a topological sort of a collection of courses
   * could be further sorted lexicographically by their course number so that
   * (to the maximum extent possible) the courses with the lowest number are
   * listed first.
   */
  setLexicographicallySorted(p0: boolean): void;
  /**
   * Returns the comparator that will be used for lexicographic sorting. If
   * `null`, the natural order is used.
   */
  getComparator(): JavaObject<"java.util.Comparator">;
  /**
   * Sets the comparator that will be used if lexicographic sorting is
   * enabled. If `null`, which is the default, the natural order is
   * used.
   */
  setComparator(p0: JavaObject<"java.util.Comparator">): void;
  /**
   * Performs a topological sort on the elements of a collection using the
   * current settings, returning the sorted elements in a list.
   */
  topSort(p0: JavaObject<"java.util.Collection">): JavaObject<"java.util.List">;
  /**
   * Returns a set of the direct and indirect objects required by an object.
   */
  static getAllDependants(p0: DependencyRelation): JavaObject<"java.util.Set">;
}
declare type JavaType_ca_cgjennings_algo_TopologicalSorter = TopologicalSorter;

