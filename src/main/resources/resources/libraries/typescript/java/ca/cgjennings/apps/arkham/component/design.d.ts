// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * An abstract base class for design supports that create verbal reports to
 * describe their design analyses. The reports can include basic HTML
 * formatting.
 */
declare class AbstractVerbalDesignSupport {
  /**
   * Creates a new verbal design support that will support the specified
   * component.
   */
  constructor(p0: JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">);
  /**
   * Returns the game component that this design support will analyze.
   */
  getGameComponent(): JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">;
  /**
   * Returns the design support's verbal report as a string.
   */
  getReport(): string;
  markChanged(): void;
  isDesignValid(): boolean;
  updateSupportView(p0: JavaObject<"java.awt.Component">): void;
  createSupportView(): JavaObject<"java.awt.Component">;
}
declare type JavaType_ca_cgjennings_apps_arkham_component_design_AbstractVerbalDesignSupport = AbstractVerbalDesignSupport;

/**
 * A consequence set formatter formats an ordered list of <i>possible</i>
 * verbal design consequences. In this context, a design consequence refers to
 * the possibly unintended and often hard-to-predict side effects of a design
 * decision that result from trying to balance competing concerns in an
 * ill-structured problem space. The consequence set formatter helps the user to
 * visualize how these consequences change over time as design proceeds by
 * comparing the consequences of the previous design iteration to the current
 * design.
 * 
 * <p>
 * During a design support analysis, the design analyzer goes through each of
 * the possible consequences, <i>in order</i>, and indicates whether it applies
 * to the current design. The consequence set formatter will compare how the
 * consequences have changed between the current design and the previous design,
 * and use different formatting to provide visual feedback of which consequences
 * are the same, which no longer apply, and which are new.
 * 
 * <p>
 * Consequences may be divided into categories, with a separate formatter for
 * each category. Because all formatting is written to a `StringBuilder`
 * provided by the caller, the results from each category can easily be
 * collected into a single formatted document.
 * 
 * <p>
 * If for some reason you cannot process each possible consequence in the same
 * order for each analysis, this class will not produce reliable results.
 * However, you could build your own formatter using the `Diff` algorithm.
 * 
 * <p>
 * Typically, the output produced by this class is a formatted HTML list, but it
 * can be customized to produce other formats, including plain text.
 */
declare class ConsequenceSet {
  /**
   * Create a consequence set with an empty category name.
   */
  constructor();
  /**
   * Create a consequence set with a specific category name.
   */
  constructor(p0: string);
  /**
   * Create a consequence set with a specific category name and installs a
   * default style for the given colour.
   */
  constructor(p0: string, p1: JavaObject<"java.awt.Color">);
  /**
   * Adds the next consequence to the set. If a string equal to this
   * consequence is already in the set, the set will not be modified.
   */
  add(p0: string): void;
  /**
   * Clears the current consequence list. This can be called to reuse an
   * existing consequence set.
   */
  reset(): void;
  /**
   * Returns the number of consequences that have been added to the set.
   */
  size(): number;
  /**
   * Returns an iterator over the consequences in the set.
   */
  iterator(): JavaObject<"java.util.Iterator">;
  /**
   * Returns the category name for this formatter. This describes the general
   * category of consequences included in the set, if more than one category
   * is being used.
   */
  getCategory(): string;
  /**
   * Sets the category name for this formatter. The category name, if any, is
   * typically printed at the top of the consequence list. It may be
   * `null` to indicate that categories are not being used.
   */
  setCategory(p0: string): void;
  /**
   * Sets all of the markup for the list to a set of suitable defaults for
   * writing HTML documents. The list text will use the specified colour, or
   * black if color is `null`.
   */
  installDefaultStyle(p0: JavaObject<"java.awt.Color">): void;
  /**
   * Sets the markup to write before and after the text of a deleted entry.
   * Typically this will include a `<li>` tag pair and some style
   * instructions.
   */
  setDeletedEntryMarkup(p0: string, p1: string): void;
  /**
   * Sets the markup to write before and after the text of an entry that does
   * not change from the previous consequence set to this one. Typically this
   * will include a `<li>` tag pair and some style instructions.
   */
  setKeptEntryMarkup(p0: string, p1: string): void;
  /**
   * Sets the markup to write before and after the text of a new entry that
   * was not present in the previous consequence set. Typically this will
   * include a `<li>` tag pair and some style instructions.
   */
  setNewEntryMarkup(p0: string, p1: string): void;
  /**
   * Sets the markup written to start and the list.
   */
  setListMarkup(p0: string, p1: string): void;
  setEntrySeparatorMarkup(p0: string): void;
  /**
   * Creates a formatted list of consequences that compares the current design
   * state to the previous design state and appends them to the string
   * builder.
   */
  formatConsequences(p0: JavaObject<"java.lang.StringBuilder">, p1: ConsequenceSet, p2: string): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_component_design_ConsequenceSet = ConsequenceSet;

/**
 * A design support provides feedback to the user about the design of their game
 * component. The goal of a design support is to help the user produce better
 * designs. Some ways of doing this are:
 * <ol>
 * <li> help the user to explore the space of possible designs more thoroughly
 * by helping them discover alternatives
 * <li> help the user to compare their design to known designs or to other
 * variations of the current design
 * <li> help the user to understand the possible consequences of their design
 * decisions
 * <li> inform the user when the design does not meet the usual design rules for
 * the component type
 * </ol>
 * 
 * <p>
 * A game component either includes design support or it does not. If it
 * includes design support, then it will have a single design support instance
 */
declare interface DesignSupport {
  /**
   * Returns the game component being supported. A given instance of a design
   * support can only ever support one component.
   */
  getGameComponent(): JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">;
  /**
   * When a support is attached to an editor, the editor will call this to
   * mark the analysis as out of date when the component is edited.
   */
  markChanged(): void;
  /**
   * Creates an interface component that will display or visualize the design
   * support for the user. An editor for a game component that includes design
   * support may create a view to add to its interface. It will then pass its
   * view to the design support when it wants the design support to update the
   * support content.
   */
  createSupportView(): JavaObject<"java.awt.Component">;
  /**
   * Updates a support view created by this design support to reflect the
   * current design analysis. Because it may be costly to create this
   * visualization, the view is not expected to update automatically. Instead,
   * the game component editor will monitor the component for changes and then
   * schedule an update of the the view for some future time.
   */
  updateSupportView(p0: JavaObject<"java.awt.Component">): void;
  /**
   * Returns `true` if the component's design is valid. The exact
   * meaning of "valid" depends on the component type, but the general intent
   * is that invalid components break the usual design rules for the component
   * type in such a way that the resulting component may be unfair. Strange
   * Eons does not use this value itself, but there are preference settings
   * that allow users to request that their components should be marked if
   * this returns `false`. (It is up to the plug-in author to implement
   * this in the component's `Sheet`s.
   */
  isDesignValid(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_component_design_DesignSupport = DesignSupport;

/**
 * Adapts components with legacy design support implementations to use the new
 * API.
 */
declare class LegacyDesignSupport {
  /**
   * Creates a new legacy design support adapter for a game component with
   * legacy design support methods.
   */
  constructor(p0: JavaObject<"ca.cgjennings.apps.arkham.component.design.LegacyDesignSupport.Provider">);
}
declare type JavaType_ca_cgjennings_apps_arkham_component_design_LegacyDesignSupport = LegacyDesignSupport;

/**
 * This is a utility class that can be used by design support implementations to
 * look up the current state of the various design support preference settings.
 */
declare class SupportPreferences {
  /**
   * Returns `true` if the user has requested that game component
   * editors show design support information for components with design
   * support.
   */
  static isDesignSupportEnabled(): boolean;
  /**
   * Returns the level of feedback that the user has requested when a
   * component is considered invalid. Game components that consider validity
   * (game balance, fairness) as part of their design support analysis should
   * also add support to the component's `Sheet`s to display feedback
   * when the component is invalid. This setting indicates how bold this
   * feedback should be.
   */
  static getValidationFeedbackLevel(): JavaObject<"ca.cgjennings.apps.arkham.component.design.SupportPreferences.FeedbackLevel">;
  /**
   * Returns `true` if the user has requested that components should be
   * validated more strictly. The exact interpretation of this is left up to
   * the design support, but generally it means that borderline cases that may
   * have simply been noted in the design support view ought to invalidate the
   * component.
   */
  static isStrictValidationEnabled(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_component_design_SupportPreferences = SupportPreferences;

