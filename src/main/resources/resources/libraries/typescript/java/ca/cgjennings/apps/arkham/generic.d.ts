// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * A 2.2" by 3.43" generic card.
 */
declare class GenericAmericanGameSizeCard {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericAmericanGameSizeCard = GenericAmericanGameSizeCard;

/**
 * A 1.61" by 2.48" generic card.
 */
declare class GenericAmericanMiniSizeCard {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericAmericanMiniSizeCard = GenericAmericanMiniSizeCard;

/**
 * A 2.25" by 3.5" generic card.
 */
declare class GenericBridgeSizeCard {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericBridgeSizeCard = GenericBridgeSizeCard;

/**
 * A 2" by 3.5" generic card.
 */
declare class GenericBusinessSizeCard {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericBusinessSizeCard = GenericBusinessSizeCard;

/**
 * The sheet implementation used to render the back face of
 * {@linkplain GenericCardBase generic cards}.
 */
declare class GenericCardBackSheet {
  constructor(p0: GenericCardBase);
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericCardBackSheet = GenericCardBackSheet;

/**
 * The base class for generic cards. Each subclass implements
 * a specific size.
 */
declare class GenericCardBase {
  /**
   * Returns the card's corner radius, in points.
   * 
   * <p>
   * Subclasses can override this to change the corner radius.
   * The base class returns 15 points.
   */
  getCornerRadius(): number;
  /**
   * Returns the full name of the card type, as shown in the New Component dialog.
   */
  getLongName(): string;
  /**
   * Returns the short name of the card type.
   */
  getShortName(): string;
  toString(): string;
  /**
   * Clears the card content without affecting the card's
   * design settings.
   */
  clearContent(): void;
  clearAll(): void;
  convertFrom(p0: JavaObject<"ca.cgjennings.apps.arkham.component.conversion.ConversionSession">): void;
  clone(): GenericCardBase;
  /**
   * Returns the ID string that succinctly describes the card type.
   */
  getId(): string;
  /**
   * Returns the card width, excluding the bleed margin.
   * Due to rounding and other factors, this may not be exactly
   * the same as the width used to create the card.
   */
  getWidthLength(): JavaObject<"ca.cgjennings.apps.arkham.Length">;
  /**
   * Returns the card height, excluding the bleed margin.
   * Due to rounding and other factors, this may not be exactly
   * the same as the height used to create the card.
   */
  getHeightLength(): JavaObject<"ca.cgjennings.apps.arkham.Length">;
  /**
   * Sets the title of the card. The title and name are the
   * same for generic cards, so this is equivalent to calling
   * `#setName(java.lang.String)`, except that for consistency
   * with `#setText(String)` it won't throw an exception
   * if the title is null.
   */
  setTitle(p0: string): void;
  /**
   * Returns the title of the card. This is equivalent to calling
   * `#getName()`.
   */
  getTitle(): string;
  /**
   * Sets the main body text of the card.
   */
  setText(p0: string): void;
  /**
   * Returns the main body text of the card.
   */
  getText(): string;
  /**
   * Sets the font family used to draw title text. The family
   * must either be registered or the name of a locally installed
   * font. If the family name begins with the string
   * `"cloud:"`, then the rest of the string is treated as
   * the name of a cloud font family, and it will be downloaded
   * and registered if it is not already available.
   */
  setTitleFamily(p0: string): void;
  /**
   * Returns the font family used to draw title text.
   */
  getTitleFamily(): string;
  /**
   * Sets the font family used to draw main body text. The family
   * must either be registered or the name of a locally installed
   * font. If the family name begins with the string
   * `"cloud:"`, then the rest of the string is treated as
   * the name of a cloud font family, and it will be downloaded
   * and registered if it is not already available.
   */
  setTextFamily(p0: string): void;
  /**
   * Returns the font family used to draw main body text.
   */
  getTextFamily(): string;
  /**
   * Sets the base font size used to draw text. The size is
   * clamped to a range of 6 to 72 points. The size used
   * for headings is derived from the base size automatically,
   * and the initial font size is chosen based on the
   * card dimensions.
   */
  setBaseFontSize(p0: number): void;
  /**
   * Returns the base font size used to draw text.
   */
  getBaseFontSize(): number;
  /**
   * Sets whether the card should display only its text content.
   */
  setTextOnly(p0: boolean): void;
  /**
   * Returns whether the card should display only its text content.
   */
  isTextOnly(): boolean;
  /**
   * Sets whether the interior (safe area) of the card should
   * be filled with a translucent overlay. This helps define
   * the card border and makes text easier to read on dark
   * or busy face designs.
   */
  setInteriorFilled(p0: boolean): void;
  /**
   * Returns whether the interior (safe area) of the card
   * is filled with a translucent overlay.
   */
  isInteriorFilled(): boolean;
  /**
   * Sets whether the portrait is drawn under the face of the card.
   * This can be used with a card face design with strategic holes
   * to reveal the portrait or draw complex ornamentation around it.
   */
  setPortraitUnderFace(p0: boolean): void;
  /**
   * Returns whether the portrait is drawn under the face of the card.
   */
  isPortraitUnderFace(): boolean;
  createDefaultEditor(): JavaObject<"ca.cgjennings.apps.arkham.AbstractGameComponentEditor">;
  createDefaultSheets(): JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">[];
  getPortraitCount(): number;
  getPortrait(p0: number): JavaObject<"ca.cgjennings.apps.arkham.component.DefaultPortrait">;
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericCardBase = GenericCardBase;

/**
 * Editor for "generic cards", that is, subclasses of
 * `GenericCardBase`, a set of basic general purpose
 * cards for exploration and  prototyping.
 */
declare class GenericCardEditor {
  /**
   * Creates a new editor for markers. The editor will initially contain a
   * default marker.
   */
  constructor();
  /**
   * Creates a new editor for the specified marker.
   */
  constructor(p0: GenericCardBase);
  replaceEditedComponent(p0: GenericCardBase): void;
  populateFieldsFromComponent(): void;
  populateComponentFromDelayedFields(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericCardEditor = GenericCardEditor;

/**
 * The sheet implementation used to render the front face of
 * {@linkplain GenericCardBase generic cards}.
 */
declare class GenericCardFrontSheet {
  constructor(p0: GenericCardBase);
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericCardFrontSheet = GenericCardFrontSheet;

/**
 * A 2.66" by 4.7" generic card.
 */
declare class GenericCraftingSizeCard {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericCraftingSizeCard = GenericCraftingSizeCard;

/**
 * A 1.75" by 3.5" generic card.
 */
declare class GenericDominoSizeCard {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericDominoSizeCard = GenericDominoSizeCard;

/**
 * A 1.73" by 2.64" generic card.
 */
declare class GenericEuropeanMiniSizeCard {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericEuropeanMiniSizeCard = GenericEuropeanMiniSizeCard;

/**
 * A 3.5" by 5.5" generic card.
 */
declare class GenericJumboSizeCard {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericJumboSizeCard = GenericJumboSizeCard;

/**
 * A 1.25" by 1.75" generic card.
 */
declare class GenericMicroSizeCard {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericMicroSizeCard = GenericMicroSizeCard;

/**
 * A 1.75" by 2.5" generic card.
 */
declare class GenericMiniSizeCard {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericMiniSizeCard = GenericMiniSizeCard;

/**
 * A 2.48" by 3.46" generic card.
 */
declare class GenericPokerSizeCard {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericPokerSizeCard = GenericPokerSizeCard;

/**
 * A 2.32" by 3.58" generic card.
 */
declare class GenericSkatSizeCard {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericSkatSizeCard = GenericSkatSizeCard;

/**
 * A 2" by 2" generic card.
 */
declare class GenericSquare2_00InSizeCard {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericSquare2_00InSizeCard = GenericSquare2_00InSizeCard;

/**
 * A 2.5" by 2.5" generic card.
 */
declare class GenericSquare2_50InSizeCard {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericSquare2_50InSizeCard = GenericSquare2_50InSizeCard;

/**
 * A 2.75" by 2.75" generic card.
 */
declare class GenericSquare2_75InSizeCard {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericSquare2_75InSizeCard = GenericSquare2_75InSizeCard;

/**
 * A 2.75" by 4.75" generic card.
 */
declare class GenericTarotSizeCard {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericTarotSizeCard = GenericTarotSizeCard;

/**
 * A 2.5" by 3.5" generic card.
 */
declare class GenericTradingGameSizeCard {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericTradingGameSizeCard = GenericTradingGameSizeCard;

/**
 * A 2.45" by 3.95" generic card.
 */
declare class GenericTrumpSizeCard {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_generic_GenericTrumpSizeCard = GenericTrumpSizeCard;

