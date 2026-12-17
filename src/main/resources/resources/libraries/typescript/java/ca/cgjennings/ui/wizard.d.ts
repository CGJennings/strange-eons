// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * An abstract base class for wizard models. This base class provides all the
 * functionality required by a wizard model except for
 * `WizardModel#getPageOrder()`. Because the implementations of the other
 * methods must call `getPageOrder()`, subclasses that do not represent
 * the page order internally as an array should consider caching the
 * `getPageOrder()` for performance reasons.
 */
declare class AbstractWizardModel {
  constructor();
  aboutToHide(p0: number, p1: JavaObject<"javax.swing.JComponent">): void;
  aboutToShow(p0: number, p1: JavaObject<"javax.swing.JComponent">): void;
  addWizardListener(p0: WizardListener): void;
  backward(): number;
  canFinish(): boolean;
  canGoBackward(): boolean;
  canGoForward(): boolean;
  finish(): JavaObject<"java.lang.Object">;
  forward(): number;
  getCurrentPage(): number;
  getPageCount(): number;
  isProgressBlocked(): boolean;
  removeWizardListener(p0: WizardListener): void;
  reset(): void;
  setCurrentPage(p0: number): void;
  getCurrentPageComponent(): JavaObject<"javax.swing.JComponent">;
  setProgressBlocked(p0: boolean): void;
}
declare type JavaType_ca_cgjennings_ui_wizard_AbstractWizardModel = AbstractWizardModel;

/**
 * A default implementation of `WizardModel`.
 * 
 * <p>
 * The methods `#aboutToHide`, `#aboutToShow`, and `#finish`
 * take no direct action but do fire events.
 */
declare class DefaultWizardModel {
  /**
   * Creates a default wizard model with no pages. The user must call
   * `#setPages` before using the model.
   */
  constructor();
  /**
   * Creates a default wizard model with an initial set of pages.
   */
  constructor(p0: JavaObject<"javax.swing.JComponent">[]);
  /**
   * Sets the list of fixed pages to be used by the model. This does not reset
   * the page order, so it can be used to create non-linear page structures.
   * For example, depending on the controls selected by the user, you could
   * set an alternate page order that diverges after the current page.
   */
  setPages(p0: JavaObject<"javax.swing.JComponent">[]): void;
  /**
   * Returns the current page order. This is identical to calling
   * `#getPageOrder()`; this method is provided for symmetry with
   * `#setPages`.
   */
  getPages(): JavaObject<"javax.swing.JComponent">[];
  getPageOrder(): JavaObject<"javax.swing.JComponent">[];
}
declare type JavaType_ca_cgjennings_ui_wizard_DefaultWizardModel = DefaultWizardModel;

/**
 * A base class for `WizardListener`s that provides no-op implementations
 * for all of the listener methods. This allows you to create listeners that
 * only implement the methods you are interested in.
 */
declare class WizardAdapter {
  constructor();
  wizardPageOrderChanged(p0: WizardEvent): void;
  wizardReset(p0: WizardEvent): void;
  wizardPageChanged(p0: WizardEvent): void;
  wizardHidingPage(p0: WizardEvent): void;
  wizardShowingPage(p0: WizardEvent): void;
  wizardFinished(p0: WizardEvent): void;
  wizardBlockStateChanged(p0: WizardEvent): void;
}
declare type JavaType_ca_cgjennings_ui_wizard_WizardAdapter = WizardAdapter;

/**
 * Controllers encapsulate the logic needed to coordinate the various components
 * of a wizard dialog. By using a controller, you do not need to subclass a
 * specific wizard dialog base class. Instead, you can convert any group of
 * appropriate controls to have wizard-like functionality.
 * 
 * <p>
 * The controller links a group of `JButton`s, a `WizardPanel`, and
 * a `WizardModel`. The buttons are used to control the page turning and
 * finish actions of the panel. The controller will attach appropriate listeners
 * to the buttons and use these to modify the current page in the model or
 * finish the wizard.
 */
declare class WizardController {
  /**
   * Creates a new controller that makes a `WizardPanel` interactive by
   * linking it with a set of controls and a `WizardModel`.
   */
  constructor(p0: JavaObject<"javax.swing.JButton">, p1: JavaObject<"javax.swing.JButton">, p2: JavaObject<"javax.swing.JButton">, p3: WizardPanel, p4: WizardModel);
  /**
   * Removes all listeners installed by the controller and causes it to cease
   * functioning as a controller. This should be called if you wish to replace
   * this controller with another one.
   */
  dispose(): void;
  /**
   * Returns the button that advances to the next page.
   */
  getNextPageButton(): JavaObject<"javax.swing.JButton">;
  /**
   * Returns the button that goes back to the next page.
   */
  getPreviousPageButton(): JavaObject<"javax.swing.JButton">;
  /**
   * Returns the button that finishes the wizard.
   */
  getFinishButton(): JavaObject<"javax.swing.JButton">;
  /**
   * Returns the panel that displays the pages of the wizard.
   */
  getPanel(): WizardPanel;
  /**
   * Returns the model that controls the page logic.
   */
  getModel(): WizardModel;
}
declare type JavaType_ca_cgjennings_ui_wizard_WizardController = WizardController;

/**
 * Describes events that are fired by a `WizardModel` to a
 * `WizardListener`.
 */
declare class WizardEvent {
  constructor(p0: WizardModel);
  constructor(p0: WizardModel, p1: number, p2: JavaObject<"javax.swing.JComponent">);
  /**
   * Returns the model that fired the event.
   */
  getSource(): WizardModel;
  /**
   * Returns the index of the page referred to by the event, or -1 if no page
   * index is relevant.
   */
  getPageIndex(): number;
  /**
   * Returns the page component referred to by the event, or `null` if
   * no page is relevant.
   */
  getPage(): JavaObject<"javax.swing.JComponent">;
}
declare type JavaType_ca_cgjennings_ui_wizard_WizardEvent = WizardEvent;

/**
 * Interface implemented by objects that listen to events fired from a
 * `WizardModel`.
 */
declare interface WizardListener {
  /**
   * Event fired when the set of pages in the model changes.
   */
  wizardPageOrderChanged(p0: WizardEvent): void;
  /**
   * Event fired when the model is reset to its initial state.
   */
  wizardReset(p0: WizardEvent): void;
  /**
   * Event fired when the model's current page changes.
   */
  wizardPageChanged(p0: WizardEvent): void;
  /**
   * Event fired when a page is being left.
   */
  wizardHidingPage(p0: WizardEvent): void;
  /**
   * Event fired when a page is becoming the current page.
   */
  wizardShowingPage(p0: WizardEvent): void;
  /**
   * Event fired when the model's `WizardModel#finish` method is called.
   */
  wizardFinished(p0: WizardEvent): void;
  /**
   * Event fired when the model's progress is blocked or unblocked.
   */
  wizardBlockStateChanged(p0: WizardEvent): void;
}
declare type JavaType_ca_cgjennings_ui_wizard_WizardListener = WizardListener;

/**
 * Models the steps and step transitions in a wizard dialog.
 */
declare interface WizardModel {
  /**
   * Resets the model. This is called when the model is installed in a dialog.
   * It allows the model to be reused in multiple dialogs. This will reset the
   * current page to its initial value and will typically reset the interface
   * components that represent the wizard pages to an initial state.
   * (Alternatively, any existing page components may be thrown out and a new
   * set created.)
   */
  reset(): void;
  /**
   * Returns the current order of pages in the wizard. This method is called
   * to set up the panel and before each page transition. This allows the
   * model to change the page order in response to user choices.
   * 
   * <p>
   * Unless otherwise stated, the caller must assume that the returned array
   * should be considered immutable. Changing the values of elements in the
   * array is forbidden.
   */
  getPageOrder(): JavaObject<"javax.swing.JComponent">[];
  /**
   * Returns the index of the current page.
   */
  getCurrentPage(): number;
  /**
   * Sets the current page of the internal model.
   */
  setCurrentPage(p0: number): void;
  /**
   * Returns the number of pages in the current set of pages.
   */
  getPageCount(): number;
  /**
   * Returns `true` if there is a page after the current page. This
   * method must always return `false` when progress is blocked.
   */
  canGoForward(): boolean;
  /**
   * Returns `true` if there is a page before the current page.
   */
  canGoBackward(): boolean;
  /**
   * Returns `true` if the wizard can be finished in its current state.
   * This method must always return `false` when progress is blocked.
   */
  canFinish(): boolean;
  /**
   * Causes the model's internal representation to move to the next page.
   */
  forward(): number;
  /**
   * Causes the model's internal representation to move to the previous page.
   */
  backward(): number;
  /**
   * Completes the wizard, causing any relevant actions to take place. It may
   * optionally return an arbitrary object to represent this result.
   */
  finish(): JavaObject<"java.lang.Object">;
  /**
   * Sets whether or not progress is blocked. When progress is blocked,
   * `#canGoForward()` and `#canFinish()` must always return
   * `false`. The progress blocking state can be cleared by calling this
   * method with false, and is cleared automatically if the page changes.
   * Blocking provides a mechanism for individual pages to prevent progress if
   * they are missing required information.
   */
  setProgressBlocked(p0: boolean): void;
  /**
   * Returns `true` if progress is currently blocked.
   */
  isProgressBlocked(): boolean;
  /**
   * Called before a page is displayed. The following procedure describes how
   * the model is consulted when moving to a new page:
   * <ol>
   * <li> User clicks next (or back).
   * <li> `#aboutToHide` called for current page.
   * <li> `#forward` (or `#backward`) is called.
   * <li> `#getPageOrder` and `#getCurrentPage` called to
   * determine which page to display.
   * <li> `#aboutToShow` called for new current page.
   * <li> New page is displayed. Back, next, and finish buttons are updated to
   * enable them based on `#canGoBackward()` and related methods.
   * </ol>
   */
  aboutToShow(p0: number, p1: JavaObject<"javax.swing.JComponent">): void;
  /**
   * Called before the current page is hidden when switching pages. After this
   * is called, but before `#aboutToShow` is called,
   * `#getPageOrder` will be called to determine if the page order has
   * changed.
   */
  aboutToHide(p0: number, p1: JavaObject<"javax.swing.JComponent">): void;
  /**
   * Adds a listener that will receive `WizardEvent`s from the model.
   */
  addWizardListener(p0: WizardListener): void;
  /**
   * Removes a listener from the list of listeners so that it no longer
   * receives `WizardEvent`s from the model.
   */
  removeWizardListener(p0: WizardListener): void;
}
declare type JavaType_ca_cgjennings_ui_wizard_WizardModel = WizardModel;

/**
 * An interface panel that acts as a view for a `WizardModel`. It is not
 * directly linked to the surrounding dialog or other container, but listens for
 * events from the model. So, for example, to implement the Next and Back
 * buttons, you would give them action listeners that call the model's
 * `WizardModel#forward()` and `WizardModel#backward()` methods.
 * Typically, you don't set up this logic yourself but instead create a
 * `WizardController` to handle it for you.
 */
declare class WizardPanel {
  /**
   * Creates a new panel for viewing the pages of a `WizardModel`. The
   * panel will have a `null` model.
   */
  constructor();
  /**
   * Creates a new panel for viewing the pages of a `WizardModel`. The
   * panel will use the provided model.
   */
  constructor(p0: WizardModel);
  /**
   * Sets the model used by the panel to determine which pages to show.
   */
  setModel(p0: WizardModel): void;
  /**
   * Returns the model used to determine which pages to display and to
   * navigate between pages. May be `null`.
   */
  getModel(): WizardModel;
  /**
   * This method is overridden to have no effect. The wizard panel must use a
   * specific layout manager in order to control page flipping correctly, so
   * it ignores requests to change that manager. This method does nothing
   * rather than throwing an exception in order to avoid issues with GUI
   * layout editing tools.
   */
  setLayout(p0: JavaObject<"java.awt.LayoutManager">): void;
}
declare type JavaType_ca_cgjennings_ui_wizard_WizardPanel = WizardPanel;

