/**
 * @fileoverview  Global Zustand store.
 *
 * Holds only the state that causes DOM re-renders (loading, hover,
 * panel open/close).  Per-frame 3D animation state (camera Z spring,
 * rotation targets, idle timer) lives in useRef inside the relevant
 * canvas components to avoid unnecessary React reconciliation.
 *
 * @module store/useStore
 */
import { create } from 'zustand';

/**
 * @typedef {Object} AppState
 * @property {boolean}      loaded         Scene fully loaded
 * @property {number}       loadProgress   0–100
 * @property {number|null}  hoveredPlanet  Index of hovered planet (or null)
 * @property {number|null}  activePlanet   Index of planet whose panel is open
 * @property {boolean}      panelOpen      Side-panel visibility
 * @property {{x:number, y:number, z:number}|null} flyTarget  Camera fly destination
 */

const useStore = create((set) => ({
  /* ── Loading ── */
  loaded:        false,
  loadProgress:  0,
  setLoadProgress: (p) => set({ loadProgress: p }),
  setLoaded:     ()  => set({ loaded: true }),

  /* ── Interaction ── */
  hoveredPlanet: null,
  hoverPlanet:   (idx) => set({ hoveredPlanet: idx }),

  /* ── Side Panel ── */
  activePlanet:  null,
  panelOpen:     false,
  flyTarget:     null,

  /**
   * Open the panel for planet `idx` and set a camera fly target.
   * @param {number} idx
   * @param {{x:number,y:number,z:number}} worldPos
   */
  openPanel: (idx, worldPos) =>
    set({
      activePlanet: idx,
      panelOpen:    true,
      flyTarget:    { x: worldPos.x * 0.35, y: worldPos.y * 0.35, z: 20 },
    }),

  closePanel: () =>
    set({ activePlanet: null, panelOpen: false, flyTarget: null }),
}));

export default useStore;
