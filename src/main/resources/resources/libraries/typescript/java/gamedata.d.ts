// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * An abstract base class that provides default implementations for some methods
 * in `ExpansionSymbolTemplate`.
 */
declare class AbstractExpansionSymbolTemplate {
  constructor();
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * The abstract base class will return the same value as
   * `getVariantCount()`.
   */
  getLogicalVariantCount(): number;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * The abstract base class will return the same value as
   * `getVariantName( variant )`.
   */
  getLogicalVariantName(p0: number): string;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * The abstract base class will return the same value as
   * `getVariantIcon()`.
   */
  getLogicalVariantIcon(p0: number): JavaObject<"javax.swing.Icon">;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * The abstract base class returns a icons that match the default variant
   * styles.
   */
  getVariantIcon(p0: number): JavaObject<"javax.swing.Icon">;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * This abstract base class always returns `null`, yielding a default
   * backdrop paint.
   */
  getDesignBackdropForVariant(p0: number): JavaObject<"java.awt.Paint">;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * This abstract base class returns `false`.
   */
  canGenerateVariantsAutomatically(): boolean;
  /**
   * Given an example image, generates a symbol variant automatically.
   * 
   * <p>
   * If `#canGenerateVariantsAutomatically()` returns `false`,
   * then this method throws an `UnsupportedOperationException`.
   * Otherwise, the abstract base class provides a default variant-generating
   * algorithm based on the icons for Arkham Horror. This can be used as-is
   * when appropriate, or if useful it can be used as a starting point for
   * generating an appropriate image for the game in question. (For example,
   * you could request variant 0 to get an image that is known to be
   * black-and-white and have an alpha channel as described below.)
   * 
   * <p>
   * <b>Details of the default implementation:</b>
   * In Arkham Horror, there are two different styles for expansion symbols.
   * Older expansions used a single-colour dark logo which was inverted on
   * cards with a dark background. Newer expansions use a single logo embedded
   * in a circle. The circle has a dark outline and a light background, over
   * which is laid a dark logo. This allows the same graphic to be seen easily
   * on both light and dark cards. With Miskatonic Horror, a new "required"
   * variant has been added that replaces the dark colour with a golden one.
   * 
   * <p>
   * To recreate these styles, this method proceeds as follows:
   * <ol>
   * <li> Convert the image to greyscale.
   * <li> Assume one of three cases:
   * <ol>
   * <li>The user has passed in a single-colour logo with proper transparency.
   * <li>The user has passed in a single-colour logo with no transparency,
   * such as a scan of a paper sketch.
   * <li>The user has passed in a mixed-colour logo (the new style) with
   * proper transparency.
   * </ol>
   * To determine which case applies, the image pixels are analyzed. If none
   * of the pixels have any transparency (alpha=255), case 2 is assumed. If
   * there is a small range of pixel values, case 1 is assumed (the small
   * range allows for some noise). Otherwise, case 3 is assumed.
   * <li> Cases 1 and 2 are based on the older single-colour logos. A logo is
   * created by setting each pixel to an appropriate colour for the variant
   * type. For case 1, the original transparency is kept. For case 2, the
   * transparency is taken from the pixel brightness: white pixels (paper)
   * will become transparent.
   * <li> For case 3, the range of brightness values present in the original
   * image will be mapped to a range of colours appropriate for the variant.
   * For variants 0 and 1, this is dark to white, For variant 2, this is
   * golden to white.
   * </ol>
   */
  generateVariant(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * This abstract base class returns `false`.
   */
  isCustomDrawn(): boolean;
}
declare type JavaType_gamedata_AbstractExpansionSymbolTemplate = AbstractExpansionSymbolTemplate;

/**
 * Represents the entries listed in the
 * {@linkplain ca.cgjennings.apps.arkham.NewEditorDialog New Editor dialog} and
 * maps those entries to their respective component classes (or scripts).
 * Primarily, this class is used by extensions to register new kinds of game
 * components {@linkplain #add from a class map file}. This class can also be
 * used to examine class map file entries programmatically.
 */
declare class ClassMap {
  /**
   * Creates a new class map that contains entries parsed from the specified
   * class map resources.
   */
  constructor(...p0: string[]);
  /**
   * Returns an iterator that iterates over the categories contained in this
   * class map.
   */
  iterator(): JavaObject<"java.util.Iterator">;
  /**
   * Returns an immutable set of the categories contained in this class map.
   */
  getCategories(): JavaObject<"java.util.Set">;
  /**
   * Returns an immutable set of the entries associated with a particular
   * category.
   */
  getCategoryEntries(p0: JavaObject<"gamedata.ClassMap.Entry">): JavaObject<"java.util.Set">;
  /**
   * Returns all non-category entries as a set.
   */
  getEntries(): JavaObject<"java.util.Set">;
  /**
   * Adds the specified class map resource to the list of such files that is
   * used to generate the contents of the New Editor dialog. The sample class
   * map (<tt>/resources/projects/new-classmap.txt</tt>) describes the format
   * of these files.
   */
  static add(p0: string): void;
  /**
   * Returns an array of the resource files that are used to build the list of
   * categories and editors in the New Component dialog.
   */
  static getClassMapFiles(): string[];
  /**
   * The special "Everything" pseudocategory. The `NewEditorDialog`
   * generates the contents of this category automatically. It is not a member
   * of the set returned by `#getCategories()`.
   */
  static readonly ENTRY_EVERYTHING_CATEGORY: JavaObject<"gamedata.ClassMap.Entry">;
}
declare type JavaType_gamedata_ClassMap = ClassMap;

/**
 * Represents the possible game component conversion options available in the
 * `ca.cgjennings.apps.arkham.ConvertMenu` and stores the data needed to
 * initiate the conversions. Primarily, this class is used by extensions to
 * register new conversion options {@linkplain #add from a conversion map file}.
 * This class can also be used to examine conversion map file entries
 * programmatically. For example, the following script code prints a list of
 * direct conversion options for the `my.example.CustomComponent`
 * component type:
 */
declare class ConversionMap {
  /**
   * Creates a new conversion map containing the entries parsed from the
   * specified conversion map resources. Groups entries are cached statically,
   * however, the group members are tracked per instance. An extension wanting
   * to inspect the manual conversion options should generally use
   * `#getShared()` instead.
   */
  constructor(...p0: string[]);
  /**
   * Returns the direct conversions from the specified component type. Only
   * conversions for installed extensions are included. The returned set is
   * immutable and only calculated once per component type.
   */
  getDirectConversions(p0: string): JavaObject<"java.util.Set">;
  /**
   * Returns the group conversions from the specified component type. Only
   * conversions for installed extensions are included. The returned map is
   * immutable and only calculated once per component type.
   */
  getGroupConversions(p0: string): JavaObject<"java.util.Map">;
  /**
   * Adds the specified conversion map resource to the list of such files that
   * is used to generate the contents of the convert menu options. The sample
   * conversion map (<tt>/resources/projects/new-conversionmap.txt</tt>)
   * describes the format of these files.
   */
  static add(p0: string): void;
  /**
   * Returns a shared instance of `ConversionMap` that can be used to
   * look up conversion options. The instance is created the first time this
   * is called. Must not be called before all extensions have been loaded.
   */
  static getShared(): ConversionMap;
}
declare type JavaType_gamedata_ConversionMap = ConversionMap;

/**
 * The expansion class represents an expansion for a `Game`. Components
 * can include a symbol to indicate that they are from a given expansion. This
 * can be done automatically, if certain keys are set for the component and
 * appropriate graphics are registered along with the expansion. Alternatively,
 * a flag can be set when registering an expansion to indicate that it is drawn
 * using custom code (the component is responsible for drawing).
 */
declare class Expansion {
  /**
   * Returns the unique code for this expansion.
   */
  getCode(): string;
  /**
   * Returns the game that this expansion belongs to. If the expansion does
   * not belong to any particular game, then the special "all games" game is
   * returned.
   */
  getGame(): Game;
  /**
   * Returns the expansion's name in the game locale.
   */
  getGameName(): string;
  /**
   * Returns the expansion's name in the interface locale.
   */
  getUIName(): string;
  /**
   * Returns the icon used to represent the expansion in the interface.
   */
  getIcon(): JavaObject<"javax.swing.Icon">;
  /**
   * Returns a string representation of the expansion. This is identical to
   * `#getUIName()`.
   */
  toString(): string;
  /**
   * Returns a symbol that is associated with this expansion.
   */
  getSymbol(p0: boolean): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a symbol that is associated with this expansion. This method can
   * be used to retrieve extra symbols beyond the standard two types used by
   * the default expansion symbol painting mechanism. Under that mechanism,
   * index 0 is the standard symbol while index 1 is the inverse symbol.
   * However, custom painting methods may assign any interpretation they wish
   * to these indices. If the requested symbol is not defined for this
   * expansion, the symbol at index 0 is returned instead.
   */
  getSymbol(p0: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns an array of all registered expansions. The returned array will
   * not be shared (that is, the caller can freely modify the contents).
   */
  static getExpansions(): Expansion[];
  /**
   * Returns an array of the expansions that have been registered for a
   * specific game. If `includeGenerics` is `true`, then
   * expansions registered for all games will also be included.
   */
  static getExpansionsForGame(p0: Game, p1: boolean): Expansion[];
  /**
   * Sorts groups of expansions by game and then by expansion name.
   */
  compareTo(p0: Expansion): number;
  /**
   * Returns the base game "expansion". This is an expansions code that is
   * used to represent no expansion. It is registered for all games, has a
   * blank icon, and `null` expansion symbol images.
   */
  static getBaseGameExpansion(): Expansion;
  /**
   * Return the expansion with the requested identifier, or `null` if
   * there is no such expansion.
   */
  static ["get"](p0: string): Expansion;
  /**
   * Registers an expansion with "regular" and "inverse" versions of a symbol.
   */
  static register(p0: Game, p1: string, p2: string, p3: string, p4: string, p5: string): Expansion;
  /**
   * Register an expansion for a game.
   * {@linkplain Game#register The game must have already be registered.} Each
   * expansion must have a unique identifier string. An easy way to construct
   * such identifiers is to append the number of the expansion to the game's
   * identifier (e.g., TAL1, TAL2 are the first two expansions for the game
   * with identifier TAL, namely Talisman). Alternatively, you could append a
   * hyphen and short mnemonic for the name of the expansion (TAL-TD, TAL-FM,
   * and so on).
   * 
   * <p>
   * Note that there is a
   * {@linkplain #getBaseGameExpansion() common "base game" expansion} that
   * all games share to indicate that no expansion applies. There is no need
   * to register an expansion for this purpose.
   */
  static register(p0: Game, p1: string, p2: string, p3: string, p4: JavaObject<"java.awt.image.BufferedImage">, p5: JavaObject<"java.awt.image.BufferedImage">[]): Expansion;
  static register(p0: Game, p1: string, p2: string, p3: string, p4: string, p5: JavaObject<"java.awt.image.BufferedImage">[]): Expansion;
  static register(p0: Game, p1: string, p2: string, p3: string, p4: JavaObject<"javax.swing.Icon">, p5: JavaObject<"java.awt.image.BufferedImage">[]): Expansion;
  /**
   * Generates a unique expansion identifier. This is not meant for use by
   * plug-ins that are registering standard expansions. Rather, it is intended
   * for use by tools that help end users create their own custom expansions.
   */
  static generateEndUserIdentifier(p0: Game): string;
  /**
   * Sets the game associated with an expansion.
   */
  static setGameForExpansion(p0: string, p1: string): void;
  /**
   * This key is updated on a component's private settings when a new
   * expansion is selected.
   */
  static readonly EXPANSION_SETTING_KEY: string;
  /**
   * This key is updated on a component's private settings when a new symbol
   * variant is selected.
   */
  static readonly VARIANT_SETTING_KEY: string;
  /**
   * Listeners that will receive notification of new registrations.
   */
  static readonly Listeners: RegistrationEventSource;
  /**
   * Returns a new, modifiable set of the expansions set on a game component
   * by reading the value of the component's `#EXPANSION_SETTING_KEY`
   * private setting.
   */
  static getComponentExpansionSymbols(p0: JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">): JavaObject<"java.util.Set">;
  /**
   * Sets the expansion symbols associated with a game component by modifying
   * the component's `#EXPANSION_SETTING_KEY` private setting. If the
   * expansion set is `null` or empty, then the base game expansion will
   * be used.
   */
  static setComponentExpansionSymbols(p0: JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">, p1: JavaObject<"java.util.Set">): void;
}
declare type JavaType_gamedata_Expansion = Expansion;

/**
 * Describes the various expansion symbols needed to decorate components. For
 * example, a particular game's components might make use of "Light", "Dark",
 * and "Golden" versions of an expansion's symbol, depending on the component
 * type. Templates are used by SE to help the user construct custom expansions
 * for personal use.
 * 
 * <p>
 * <b>Visual Variants versus Logical Variants</b><br>
 * The template allows games to distinguish between <i>visual variants</i>
 * (different expansion symbol styles) and <i>logical variants</i>
 * (different semantic variants). For example, a game might use icons that are
 * different colours for different types of components (visual variants), and
 * draw the icon in different places depending on whether the icon is indicating
 * that the component <i>belongs</i> to an expansion or
 * <i>requires</i> that expansion (logical variants). The default expansion
 * symbol painting mechanism assumes that these two classes are identical (that
 * is, that each visual variant is also a logical variant); selecting a logical
 * variant will result in the corresponding visual variant being painted.
 * 
 * <p>
 * In Strange Eons, the <b>Variant</b> menu will be populated from the logical
 * variant list, and the expansion setting on the component will be set with the
 * index of the logical variant. When creating a new expansion using
 * <b>Expansion|New</b>, the visual variant list will be used so that the user
 * can supply appropriate graphics for the different visual variants.
 */
declare interface ExpansionSymbolTemplate {
  /**
   * Returns the number of variant symbols needed for components of the game
   * this template describes. This is not the number of expansion symbols, but
   * the number of variant styles required for each symbol. For example, for
   * one game all of the symbols might be black. That is one symbol variant.
   * Another game might use black symbols on light cards, and white symbols on
   * dark cards. That is two symbol variants.
   */
  getVariantCount(): number;
  /**
   * Returns the name of the `n`th symbol variant; this is a simple
   * description in the UI language; e.g., "Regular", "Inversed".
   */
  getVariantName(p0: number): string;
  /**
   * Returns an icon that can accompany the variant name to visually
   * distinguish the style of the variant. A typical icon is a disc filled
   * with a characteristic colour taken from the variant's design.
   */
  getVariantIcon(p0: number): JavaObject<"javax.swing.Icon">;
  /**
   * Returns the number of logical variants for games that distinguish between
   * visual variants and logical variants.
   */
  getLogicalVariantCount(): number;
  /**
   * Returns the name of the `n`th logical variant for games that
   * distinguish between visual variants and logical variants.
   */
  getLogicalVariantName(p0: number): string;
  /**
   * Returns an icon that can accompany the logical variant name to visually
   * distinguish the the variant.
   */
  getLogicalVariantIcon(p0: number): JavaObject<"javax.swing.Icon">;
  /**
   * Returns a variant of the default symbol. This is a sample image that can
   * be used if the user elects not to provide one. For example, the standard
   * expansion template uses asterisk graphics for this purpose.
   */
  getDefaultSymbol(p0: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a suggested paint to use as a backdrop for this variant. This can
   * be used when selecting or editing a symbol with this variant. For
   * example, the end user expansion dialog (Expansion|New) will use this for
   * the drop boxes that the user drops symbol images on. If this method
   * returns `null`, a default paint will be used.
   */
  getDesignBackdropForVariant(p0: number): JavaObject<"java.awt.Paint">;
  /**
   * Returns `true` if the components for this game will draw the
   * expansion symbols themselves instead of relying on the default mechanism.
   */
  isCustomDrawn(): boolean;
  /**
   * Returns `true` if this template can automatically generate a family
   * of variants given an example image.
   */
  canGenerateVariantsAutomatically(): boolean;
  /**
   * Given an example image, generates a variant automatically.
   */
  generateVariant(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_gamedata_ExpansionSymbolTemplate = ExpansionSymbolTemplate;

/**
 * The game class represents a distinct, standalone game. Instances of this
 * class cannot be created directly but are instead <i>registered</i>. Each game
 * is assigned a unique code that can be used to name it in a
 * language-independent way. Game codes are typically 2-6 capital letters, but
 * this is not a requirement. For example, the code for the game
 * <i>Arkham Horror</i> is AH.
 * 
 * <p>
 * <b>Note:</b> Expansions for a game, that is, products that add new material
 * to an existing game but which cannot be used without it, are managed through
 * the `Expansion` class.
 */
declare class Game {
  /**
   * Return the unique identifier code of this game.
   */
  getCode(): string;
  /**
   * Returns the name of this game in the user interface language.
   */
  getUIName(): string;
  /**
   * Returns the name of this game in the game language.
   */
  getGameName(): string;
  /**
   * Returns the template that describes the symbol graphics used to draw
   * expansion symbols for this component.
   */
  getSymbolTemplate(): ExpansionSymbolTemplate;
  /**
   * Returns a small icon that can be used in the user interface to represent
   * the game visually.
   */
  getIcon(): JavaObject<"ca.cgjennings.ui.theme.ThemedIcon">;
  /**
   * Returns the settings instance for this game. Each registered game has
   * exactly one such instance. This is the preferred place to store the
   * default values for all of the settings used by a particular game. The
   * settings instance for a game should in turn be the parent of all of the
   * private settings instances for individual components that belong to that
   * game. (The game's settings will in turn have the shared settings as its
   * parent.)
   */
  getSettings(): JavaObject<"resources.Settings">;
  getMasterSettings(): JavaObject<"resources.Settings">;
  /**
   * Returns the default style applicator used to modify the style of new
   * objects that are added to a deck for this game.
   */
  getDefaultDeckStyleApplicator(): JavaObject<"ca.cgjennings.apps.arkham.deck.item.StyleApplicator">;
  /**
   * Sets the applicator that will be used to apply default style settings to
   * objects that are added to a deck for this game. For example, the game
   * <i>Arkham Horror</i> defines an applicator that changes the default style
   * for new lines and curves to match the movement lines used on expansion
   * boards for that game. If no applicator is explicitly set, a default
   * applicator that leaves the style unchanged will be provided.
   */
  setDefaultDeckStyleApplicator(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.StyleApplicator">): void;
  /**
   * Returns the user interface name of this game.
   */
  toString(): string;
  /**
   * Compares this game to another game. The all games instance will be
   * considered less than any other game; other games are sorted by their user
   * interface name.
   */
  compareTo(p0: Game): number;
  /**
   * Returns a special Game instance that represents "all games". This can be
   * used in a user interface when filtering by game. This game has the code
   * "*".
   */
  static getAllGamesInstance(): Game;
  /**
   * Returns the game that was registered using the code, or `null` if
   * no game has been registered with the code.
   */
  static ["get"](p0: string): Game;
  /**
   * Returns an array of all of the registered games. If includeAllGame is
   * `true`, then the special all games instance will be included at
   * index 0 in the array.
   */
  static getGames(p0: boolean): Game[];
  /**
   * Register a new game with an associated icon. This is a convenience method
   * that uses a default icon to represent the game. It is only intended for
   * use as an interim step early in the development of a game plug-in, or for
   * experimenting with the API.
   */
  static register(p0: string, p1: string): Game;
  /**
   * Register a new game with an associated icon. This method looks up the
   * names for the game using a string key and `Language`. (The
   * interface name is determined using `Language.string( code )` and
   * the game name is determined using `Language.gstring( code )`.)
   */
  static register(p0: string, p1: string, p2: JavaObject<"java.awt.image.BufferedImage">): Game;
  /**
   * Register a new game with an associated icon. This method looks up the
   * names for the game using a string key and `Language`. (The
   * interface name is determined using `Language.string( code )` and
   * the game name is determined using `Language.gstring( code )`.)
   */
  static register(p0: string, p1: string, p2: string): Game;
  /**
   * Register a new game with an associated icon. Games are registered using a
   * short identifier code, usually 2-6 letters and all caps. For example, the
   * game Arkham Horror is registered as <tt>AH</tt>.
   * 
   * <p>
   * When a component is created, a setting named `game` will be added
   * to it, set to the game code indicated by the class map file. The parent
   * settings for that component will then be the settings instance for the
   * associated game. Components not associated with a specific game in their
   * class map will be associated with the special "all games" game. (Generic
   * components like `Marker`s use this game.)
   * 
   * <p>
   * Expansions are also associated with particular games, so that only the
   * expansions that match the component currently being edited are listed as
   * choices for that component.
   * 
   * <p>
   * <b>Game Editions:</b> For games that have more than one edition, treat
   * different editions as different games if they use substantially different
   * rules or graphic design.
   */
  static register(p0: string, p1: string, p2: string, p3: JavaObject<"java.awt.image.BufferedImage">, p4: ExpansionSymbolTemplate): Game;
  /**
   * Register a new game with an associated icon. Games are registered using a
   * short identifier code, usually 2-6 letters and all caps. For example, the
   * game Arkham Horror is registered as <tt>AH</tt>.
   * 
   * <p>
   * When a component is created, a setting named `game` will be added
   * to it, set to the game code indicated by the class map file. The parent
   * settings for that component will then be the settings instance for the
   * associated game. Components not associated with a specific game in their
   * class map will be associated with the special "all games" game. (Generic
   * components like `Marker`s use this game.)
   * 
   * <p>
   * Expansions are also associated with particular games, so that only the
   * expansions that match the component currently being edited are listed as
   * choices for that component.
   * 
   * <p>
   * <b>Game Editions:</b> For games that have more than one edition, treat
   * different editions as different games if they use substantially different
   * rules or graphic design.
   */
  static register(p0: string, p1: string, p2: string, p3: string, p4: ExpansionSymbolTemplate): Game;
  /**
   * Register a new game with an associated icon. Games are registered using a
   * short identifier code, usually 2-6 letters and all caps. For example, the
   * game Arkham Horror is registered as <tt>AH</tt>.
   * 
   * <p>
   * When a component is created, a setting named `game` will be added
   * to it, set to the game code indicated by the class map file. The parent
   * settings for that component will then be the settings instance for the
   * associated game. Components not associated with a specific game in their
   * class map will be associated with the special "all games" game. (Generic
   * components like `Marker`s use this game.)
   * 
   * <p>
   * Expansions are also associated with particular games, so that only the
   * expansions that match the component currently being edited are listed as
   * choices for that component.
   * 
   * <p>
   * <b>Game Editions:</b> For games that have more than one edition, treat
   * different editions as different games if they use substantially different
   * rules or graphic design.
   */
  static register(p0: string, p1: string, p2: string, p3: JavaObject<"javax.swing.Icon">, p4: ExpansionSymbolTemplate): Game;
  /**
   * The code assigned to the special "all games" instance.
   */
  static readonly ALL_GAMES_CODE: string;
  /**
   * This key is set on a component's private settings with the code of the
   * component's game. Components from versions of Strange Eons prior to 3
   * might not have this value set; you can set in when the card is being read
   * in (for example, in a DIY's onRead function).
   */
  static readonly GAME_SETTING_KEY: string;
}
declare type JavaType_gamedata_Game = Game;

/**
 * Maintains a lock on the game data. When game data is locked, trying to add or
 * modify game data will fail by throwing an `IllegalStateException`. Game
 * data is normally locked after extensions are loaded to ensure that the
 * application remains in a consistent state. Developers may find it useful to
 * unlock the game data while debugging so that fewer application restarts are
 * required.
 * 
 * <p>
 * Some kinds of game data may not require locking to remain consistent, in
 * which case they can be modified freely. Future versions may lessen the
 * locking constraints on a kind of game data, but will not increase them.
 */
declare class Lock {
  /**
   * Returns `true` if the game data has been locked.
   */
  static isLocked(): boolean;
  /**
   * Locks or unlocks the game data.
   */
  static setLocked(p0: boolean): void;
  /**
   * Returns `true` if the game data has ever been locked during this
   * run of the application.
   */
  static hasBeenLocked(): boolean;
  /**
   * Test the lock, and if locked throw an IllegalStateException using a
   * default message.
   */
  static test(): void;
  /**
   * Test the lock, and if locked throw an IllegalStateException using a
   * custom message.
   */
  static test(p0: string): void;
  /**
   * Test the lock, and if locked throw an IllegalStateException by composing
   * a message from the message and suffix. (This allows you to add a
   * parameter to the message without having to create a concatenated string
   * in the normal case where the test passes.)
   */
  static test(p0: string, p1: string): void;
  /**
   * Throws an exception as if a test had been failed.
   */
  static fail(p0: string, p1: string): void;
  /**
   * Adds a new runnable task that will be executed just after the database is
   * locked. Game plug-ins may use this to normalize their own internal game
   * databases after all extension plug-ins have had a chance to run.
   */
  static addLockingTask(p0: JavaObject<"java.lang.Runnable">): void;
}
declare type JavaType_gamedata_Lock = Lock;

/**
 * A helper that fires registration events for some kind of game data.
 */
declare class RegistrationEventSource {
  constructor();
  addListener(p0: RegistrationListener): void;
  removeListener(p0: RegistrationListener): void;
}
declare type JavaType_gamedata_RegistrationEventSource = RegistrationEventSource;

/**
 * An interface implemented by objects that wish to be informed when new game
 * data is registered or unregistered.
 */
declare interface RegistrationListener {
  /**
   * This method is called when the relevant type of data is being registered
   * or unregistered.
   */
  gameDataRegistered(p0: JavaObject<"java.lang.Object">, p1: boolean): void;
}
declare type JavaType_gamedata_RegistrationListener = RegistrationListener;

/**
 * An abstract base class for building parsers that convert descriptive text
 * files (such as tile sets, class maps, or silhouette files) into resources.
 * 
 * <p>
 * Resource parsers can be created in <i>gentle</i> mode, in which case they
 * will avoid throwing parsing exceptions. When an error occurs in gentle mode,
 * the parser will log a warning message. Concrete subclasses should either skip
 * that resource or else substitute default values. When not running in gentle
 * mode, the parser should throw a `ResourceParserException`.
 * 
 * <p>
 * Parsers built with this class create resources by reading lines from a text
 * file. Support is included for lines that use a [key, value] syntax like
 * {@linkplain Settings settings files}, but any file format can be used. The
 * supplied line-reading methods automatically skip comment lines, and
 * concatenate lines that end in a backslash. For more details, see the
 * description of `EscapedLineReader`; this class conforms exactly to the
 * behaviour of that class when reading lines.
 */
declare class ResourceParser {
  /**
   * Creates a parser for the specified resource file.
   */
  constructor(p0: string, p1: boolean);
  /**
   * Creates a parser for the specified resource file and encoding.
   */
  constructor(p0: string, p1: string, p2: boolean);
  /**
   * Creates a parser for the specified input stream.
   */
  constructor(p0: JavaObject<"java.io.InputStream">, p1: boolean);
  /**
   * Creates a parser for the specified input stream and encoding.
   */
  constructor(p0: JavaObject<"java.io.InputStream">, p1: string, p2: boolean);
  /**
   * Returns the next resource listed in the file, or `null` if there
   * are no more resources available.
   */
  next(): JavaObject<"java.lang.Object">;
  /**
   * Sets the language that the parser will use to look up any localizable
   * values in the resource file.
   */
  setLanguage(p0: JavaObject<"resources.Language">): void;
  /**
   * Returns the language that the parser will use to look up localizable
   * values in the resource file. The default is
   * `Language#getInterface()`.
   */
  getLanguage(): JavaObject<"resources.Language">;
  /**
   * Returns `true` if the parser was created in gentle mode.
   */
  isParsingGently(): boolean;
  /**
   * Returns an identifier that can be used in error messages. If the parser
   * was created with the resource-based constructor, this will default to the
   * resource name. Otherwise it will default to `null`, but can be
   * changed with `#setIdentifier`. If the identifier is `null`,
   * then this will return `<???>`.
   */
  getIdentifierString(): string;
  /**
   * Returns the identifier. If `null`, then `null` is returned.
   * Otherwise, this is exactly the same as `#getIdentifierString()`.
   */
  getIdentifier(): string;
  /**
   * Sets the identifier to use to identify this resource in error messages.
   */
  setIdentifier(p0: string): void;
  /**
   * If this parser was created directly for a resource identifier, then
   * calling this method closes the input stream that was created for the
   * resource. If this parser was created using an input stream supplied by
   * the caller, then this method does nothing.
   */
  close(): void;
}
declare type JavaType_gamedata_ResourceParser = ResourceParser;

/**
 * An exception that may be thrown when an error occurs while parsing a resource
 * file. This exception generally indicates that the file contains a syntax
 * error.
 */
declare class ResourceParserException {
  constructor();
  constructor(p0: string);
  constructor(p0: string, p1: string);
  constructor(p0: string, p1: string, p2: number);
  constructor(p0: string, p1: string, p2: JavaObject<"ca.cgjennings.io.EscapedLineReader">);
  /**
   * Returns the resource file that was being parsed, if known, or
   * `null`.
   */
  getResourceFile(): string;
  /**
   * Returns the line number of the error, if known, or 0.
   */
  getLineNumber(): number;
  getLocalizedMessage(): string;
}
declare type JavaType_gamedata_ResourceParserException = ResourceParserException;

/**
 * A stencil shape that can be used to "cut out" a marker or token. Silhouette
 * shapes are defined using a greyscale image; white areas will be cut off while
 * black areas will be included as part of the marker's shape. Shades of grey
 * are correspondingly transparent and can be used to create soft edges via
 * antialiasing.
 */
declare class Silhouette {
  /**
   * Creates a new silhouette with unique key `key`, that will obtain a
   * stencil image from `stencilResource` and use
   * `portraitResource` as its default portrait.
   */
  constructor(p0: string, p1: string, p2: string, p3: number);
  /**
   * This constructor is used when a saved file contains a stencil that is not
   * installed in this copy of Strange Eons.
   */
  constructor(p0: string, p1: string, p2: JavaObject<"java.awt.image.BufferedImage">);
  /**
   * Returns this silhouette's unique key.
   */
  getKey(): string;
  /**
   * Returns a localized description of this silhouette.
   */
  getLabel(): string;
  /**
   * Returns a small icon that can be used to represent this silhouette in an
   * interface.
   */
  getIcon(): JavaObject<"javax.swing.Icon">;
  /**
   * Returns the stencil image for this silhouette. The stencil image's alpha
   * channel defines the shape of markers created with this silhouette.
   */
  getStencil(): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns the image resource name for this silhouette's default portrait
   * resource. This is guaranteed not to be `null`.
   */
  getDefaultPortrait(): string;
  /**
   * Returns this silhouette's bleed margin, in points, or 0 if the silhouette
   * does not include a bleed margin.
   */
  getBleedMargin(): number;
  /**
   * The portrait resource that will be returned as the default portrait by
   * all silhouettes who do not specify one.
   */
  static readonly DEFAULT_PORTRAIT: string;
  /**
   * Returns a string representation of the silhouette. This is a cover for
   * `#getLabel()`.
   */
  toString(): string;
  /**
   * Returns `true` if this silhouette and `obj` have the same
   * key.
   */
  equals(p0: JavaObject<"java.lang.Object">): boolean;
  hashCode(): number;
  /**
   * Returns the Silhouette with the specified key, or `null` if there
   * is none.
   */
  static ["get"](p0: string): Silhouette;
  /**
   * Returns an array of all of the currently registered silhouettes.
   */
  static getSilhouettes(): Silhouette[];
  /**
   * Adds silhouettes by parsing a silhouette definition file stored in
   * resources.
   */
  static add(p0: string): void;
  /**
   * Registers a new silhouette.
   */
  static register(p0: Silhouette): void;
  /**
   * Unregisters a silhouette.
   */
  static unregister(p0: Silhouette): void;
  /**
   * Listeners that are informed of registration changes.
   */
  static readonly Listeners: RegistrationEventSource;
}
declare type JavaType_gamedata_Silhouette = Silhouette;

/**
 * This class provides some static utility methods that can aid plug-in
 * developers when implementing `ExpansionSymbolTemplate#generateVariant`.
 * Much of the functionality in this class is also available from other parts of
 * the Strange Eons API, but this class gathers it in one place and provides a
 * consistent interface, making it easier to think it terms of the higher-level
 * steps needed to achieve the desired effect.
 */
declare class SymbolVariantUtilities {
  /**
   * Creates a base symbol to be used as a starting point from an arbitrary
   * image supplied by the user. The resulting image is guaranteed to:
   * <ol>
   * <li> support transparency (have an alpha channel)
   * <li> have a greyscale colour palette
   * </ol>
   * This method uses a set of heuristics to infer how the user meant the
   * image to be used as a symbol while still fulfilling the restrictions
   * above. It operates as follows:
   * <ol>
   * <li> Desaturate the image (convert it to greyscale).
   * <li> If the image does not have an alpha channel, then it is assumed that
   * the image consists of a dark symbol drawn on a light background. An alpha
   * channel will be created by setting each pixel's alpha value according to
   * the pixel's brightness (light pixels are more transparent). The
   * brightness of each pixel will the be set to 0. (The result is this a
   * black symbol with transparent areas.)
   * <li> If the image already has an alpha channel, then that alpha channel
   * is retained. If the image is greyscale, then the red, green, and blue
   * channels are also retained. Otherwise, the RGB portion of each pixel is
   * converted to black (use `#recolor` if you require a different base
   * colour).
   * <li> The alpha channel of the resulting image has some noise removed by
   * driving alpha values that are very close to 0 down to 0. (Noise in the
   * alpha channel will tend to be amplified by other effects that may be
   * applied.)
   * <li> The final, noise-cleaned image is then returned.
   * </ol>
   */
  static extractSymbol(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Trims off any completely transparent edges, ensuring that the border of
   * the image contains at least one pixel with a non-zero alpha. It is a good
   * idea to call this before scaling the image to its
   * `#standardizeSize`. Otherwise images with transparent edges will
   * appear to be smaller than the standard size even though they are not.
   */
  static trim(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a greyscale version of an image.
   */
  static desaturate(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Converts the image to a standard size. It is best to choose a standard
   * size for your symbols and covert the base image to that size before
   * applying other effects. This is necessary because the image will be
   * scaled to fit the expansion symbol region of the sheet it is painted on,
   * and you want your effects to scale consistently. (For example, suppose
   * that you did not standardize the size and you apply a 4-pixel wide
   * outline to the base image. If one expansion symbol image is twice as wide
   * as another, then when it is scaled to fit into the expansion symbol box
   * it will be scaled to half the size, so it will look like you applied a
   * 2-pixel wide outline.)
   * 
   * <p>
   * This method will produce a square image that is `size` by
   * `size` pixels. The largest dimension will be scaled up or down as
   * needed, and the opposite dimension will be padded with completely
   * transparent pixels, if necessary, to fill it out.
   * 
   * <p>
   * The following is a good rule of thumb for choosing a standard size:
   * <ol>
   * <li> Choose the largest expansion symbol region on all of your
   * components. Take this as the starting size, <i>s</i>. If the expansion
   * symbol region isn't square, take the larger dimension (though a better
   * idea would be to make it square, if possible).
   * <li> To ensure that symbols look good when printed (assuming a large
   * enough source image was provided), multiply <i>s</i> by 300/<i>t</i>,
   * where <i>t</i> is the resolution of the template image for your
   * components. (If you have not explicitly set a resolution, it will be 150,
   * meaning that you should multiply by 2.) This is your standard size.
   * </ol>
   */
  static standardizeSize(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Adds transparent padding to each edge of the image equal to
   * `paddingSize`. This is useful when you are about to apply an effect
   * that grows from the edge of the original image.
   */
  static pad(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Adds transparent padding to each edge of the image equal. This is useful
   * when you are about to apply an effect that grows from the edge of the
   * original image.
   */
  static pad(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number, p3: number, p4: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a stroked version of the source image. Note that the outline
   * colour includes an alpha value; if you pass a colour with an alpha value
   * of zero then the outline will be invisible.
   * 
   * <p>
   * This method automatically pads the source image to add enough space to
   * stroke the pixels at th edge of the image.
   */
  static outline(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a stroked version of the source image. This is identical to
   * `#outline(java.awt.image.BufferedImage, int, int)` except that it
   * takes a `Color` instance for the outline colour.
   */
  static outline(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.Color">, p2: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a version of the image with a drop shadow. Note that the shadow
   * colour includes an alpha value; if you pass a colour value with an alpha
   * of zero the shadow will be invisible.
   * 
   * <p>
   * This method automatically pads the source image to make enough space for
   * the shadow.
   */
  static shadow(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number, p3: number, p4: number, p5: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a version of the image with a drop shadow. This is identical to
   * `#shadow(java.awt.image.BufferedImage, double, int, int, int, int)`
   * except that it takes a `Color` instance for the shadow colour.
   */
  static shadow(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number, p3: JavaObject<"java.awt.Color">, p4: number, p5: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Recolours an image with a single colour. Every pixel will be set to this
   * colour; the alpha channel will not be affected, so the shape will remain
   * the same.
   */
  static recolor(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Recolours an image with a single colour. This is identical to
   * `#recolor(java.awt.image.BufferedImage, int)` except that it takes
   * a `Color` instance instead of an integer RGB value.
   */
  static recolor(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.Color">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns `true` if and only if every pixel in the source image has
   * the same RGB value (the alpha channel may vary). This can determine, for
   * example, if `#extractSymbol` has converted the image to pure black
   * or greyscale.
   */
  static isMonochrome(p0: JavaObject<"java.awt.image.BufferedImage">): boolean;
  /**
   * Returns `true` if and only if, for every pixel in the source image,
   * that pixel has identical red, green and blue levels.
   */
  static isGreyscale(p0: JavaObject<"java.awt.image.BufferedImage">): boolean;
  /**
   * Recolours an image. The source image is assumed to be greyscale. The
   * darkest pixels will be coloured with `color1`, the lightest pixels
   * will be coloured with `color2`, and pixels whose brightness is in
   * between will be interpolate between the two extremes. The interpolation
   * is non-linear, leaving a margin around the brightest and darkest pixel
   * values to allow for some noise in the image.
   * 
   * <p>
   * <b>Note:</b> This effect is applied in-place; the returned image is the
   * same as the image that is passed in.
   */
  static recolor(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Recolours an image. This is identical to
   * `#recolor(java.awt.image.BufferedImage, int, int)` except that it
   * takes `Color` instances instead of integer RGB values.
   * 
   * <p>
   * <b>Note:</b> This effect is applied in-place; the returned image is the
   * same as the image that is passed in.
   */
  static recolor(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.Color">, p2: JavaObject<"java.awt.Color">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a copy of the source image.
   */
  static copy(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Creates an icon that can be returned from
   * `ExpansionSymbolTemplate#getVariantIcon(int)`. The icon uses a
   * standard design along with a characteristic Paint or Color to represent
   * the style of the variant.
   */
  static createDefaultVariantIcon(p0: JavaObject<"java.awt.Paint">): JavaObject<"javax.swing.Icon">;
  /**
   * Creates an icon that can be returned from
   * `ExpansionSymbolTemplate#getVariantIcon(int)`. This is a
   * convenience method that creates an icon based on the colour specified by
   * the given RGB value.
   */
  static createDefaultVariantIcon(p0: number): JavaObject<"javax.swing.Icon">;
}
declare type JavaType_gamedata_SymbolVariantUtilities = SymbolVariantUtilities;

/**
 * A database of available tile set resources.
 */
declare class TileSet {
  /**
   * Adds a tile set resource to the list of tile set files. If the tile set
   * has not been added previously, its entries will be parsed and added to
   * the available tiles.
   */
  static add(p0: string): void;
  /**
   * Returns the names of all of the resource files that have been added by
   * calling `#add`.
   */
  static getTileSets(): string[];
  /**
   * Returns all entries from all added tile sets as an immutable set.
   */
  static getTileSetEntries(): JavaObject<"java.util.Set">;
}
declare type JavaType_gamedata_TileSet = TileSet;

