/**
 * @fileoverview  Planet definitions — name, colour, geometry, orbit data.
 * @module config/planets
 */

/**
 * @typedef  {Object} PlanetDef
 * @property {string} name     Display name & PANEL_CONTENT key
 * @property {string} icon     Emoji for panel header
 * @property {string} color    CSS hex colour
 * @property {number} hex      Three.js hex int
 * @property {string} geo      Geometry factory key
 * @property {string} idx      Two-digit display index
 * @property {number} radius   Mesh radius
 * @property {number} dist     Orbital distance from sun
 * @property {number} yOff     Vertical offset from orbital plane
 * @property {number} zOff     Z-depth offset for cinematic perspective
 * @property {number} speed    Orbital angular speed (rad / frame)
 * @property {number} selfSpin Self-rotation speed (rad / frame)
 */

/** @type {ReadonlyArray<PlanetDef>} */
const PLANETS = Object.freeze([
  { name: 'About Me',     icon: '🧑‍💻', color: '#E8C46C', hex: 0xE8C46C, geo: 'Sphere',       idx: '01', radius: 1.5, dist: 5,   yOff:  0.0,  zOff:  0,  speed: 0.0028, selfSpin: 0.004  },
  { name: 'Data Science', icon: '📊',    color: '#5E7FA6', hex: 0x5E7FA6, geo: 'Torus',        idx: '04', radius: 1.0, dist: 8,   yOff:  0.8,  zOff:  1,  speed: 0.0020, selfSpin: 0.0025 },
  { name: 'Skills',       icon: '⚡',    color: '#7FB5B2', hex: 0x7FB5B2, geo: 'Icosahedron',  idx: '02', radius: 1.3, dist: 12,  yOff: -0.5,  zOff: -1,  speed: 0.0014, selfSpin: 0.003  },
  { name: 'Certificates', icon: '🏆',    color: '#D4A373', hex: 0xD4A373, geo: 'Dodecahedron', idx: '05', radius: 1.2, dist: 16,  yOff:  0.6,  zOff:  2,  speed: 0.0010, selfSpin: 0.0035 },
  { name: 'Projects',     icon: '🚀',    color: '#C7533E', hex: 0xC7533E, geo: 'Octahedron',   idx: '03', radius: 1.3, dist: 21,  yOff: -1.0,  zOff: -2,  speed: 0.0007, selfSpin: 0.005  },
  { name: 'Contact',      icon: '✉️',    color: '#B8697A', hex: 0xB8697A, geo: 'TorusKnot',    idx: '06', radius: 0.9, dist: 27,  yOff:  0.4,  zOff:  1,  speed: 0.0004, selfSpin: 0.002  },
]);

export default PLANETS;
