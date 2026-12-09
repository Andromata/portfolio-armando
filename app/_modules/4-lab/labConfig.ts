/**
 * Lab scroll choreography. All distances in viewport heights (vh), kept here
 * so the feel can be tuned after visual review without touching the logic.
 */
export const LAB_SCROLL = {
  /** Monumental title → compact topbar, workspace enters from the right. */
  entranceVh: 60,
  /** Scroll distance owned by each study while the workspace is held. */
  studyVh: 50,
  /** Fraction of a study interval to pass beyond a boundary before switching. */
  hysteresis: 0.12,
  /** Duration (s) of the programmatic scroll after a direct selection. */
  selectScroll: 0.9,
  /** Delay (ms) after a gesture ends before scroll may navigate again. */
  gestureRelease: 250,
};

/**
 * Pinned exploration needs motion and a usable height. Everything else
 * (reduced motion, very short viewports, high zoom) gets the flow layout.
 */
export const PINNED_QUERY = "(prefers-reduced-motion: no-preference) and (min-height: 520px)";

/**
 * Where the full control set fits inside the stage. Below it, advanced
 * controls move into the Settings panel (progressive disclosure).
 */
export const ROOMY_QUERY = "(min-width: 1024px) and (min-height: 820px)";

/** The monumental title. An artistic constant in every locale, like CRAFT. */
export const LAB_WORDS = ["Design", "Engineering", "Lab"] as const;
