/**
 * @fileoverview  Camera & spring-physics configuration.
 * @module config/camera
 */

/** Spring-physics tuning for the Z-distance spring. */
export const SPRING = Object.freeze({
  STIFFNESS: 0.055,
  DAMPING:   0.74,
});

/** Camera distance constraints and input scalars. */
export const CAMERA = Object.freeze({
  INIT_Z:     65,       // Start position (cinematic zoom-in)
  REST_Z:     34,       // Resting distance after load
  MIN_Z:      14,       // Closest zoom
  MAX_Z:      65,       // Farthest zoom
  FLY_Z:      20,       // Fly-to distance on planet click
  PARALLAX:   0.04,     // Max camera tilt (radians)
  DRAG_K:     0.004,    // Mouse-drag → rotation scalar
  CLAMP_X:    1.2,      // Max vertical rotation (radians)
  SCROLL_K:   0.015,    // Scroll delta → Z scalar
  IDLE_SEC:   3,        // Seconds until auto-spin
  SPIN_SPD:   0.0015,   // Auto-spin angular speed (rad / frame)
  ROT_LERP:   0.06,     // Scene-group rotation lerp factor
  CAM_LERP:   0.04,     // Camera parallax lerp factor
});

/** Planet hover-animation parameters. */
export const HOVER = Object.freeze({
  EMISSIVE_REST:  0.12,
  EMISSIVE_HOVER: 0.75,
  SCALE_REST:     1.0,
  SCALE_HOVER:    1.14,
  LERP:           0.08,
  GLOW_BASE:      0.14,
  GLOW_K:         0.6,
});

/** Star-field generation parameters. */
export const STARS = Object.freeze({
  COUNT:      8000,
  R_MIN:      80,
  R_MAX:      300,
  GIANT_P:    0.03,
  GIANT_MIN:  1.8,
  GIANT_MAX:  3.3,
  NORM_MIN:   0.3,
  NORM_MAX:   1.1,
  PT_SIZE:    0.6,
  DRIFT:      0.00008,
});

/** Shooting-star lifecycle config. */
export const SHOOTING = Object.freeze({
  INTERVAL: 130,
  MAX_AGE:  60,
  FADE_IN:  0.3,
});
