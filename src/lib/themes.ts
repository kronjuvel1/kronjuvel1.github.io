// Color palettes for the palette picker. The first one is the default.
// A palette with `light` colors follows the visitor's light/dark setting.
// `pop: false` turns off the hard offset shadows for a flat, minimal look.
// Each key maps to a --color-* variable used by Tailwind utilities, the CSS and the WebGL hero.
// To add a palette, copy one entry, give it a new id, and change the colors.

export type Palette = {
  id: string;
  name: string;
  note: string;
  light?: boolean;      // the palette is light only
  pop?: boolean;        // hard offset shadows (default true)
  colors: Colors;
  lightColors?: Colors; // used when the visitor's device is in light mode
};

type Colors = {
    rack: string;        // page background
    panel: string;       // raised surfaces
    sunken: string;      // recessed surfaces
    line: string;
    "line-strong": string;
    ink: string;         // main text
    muted: string;       // secondary text
    power: string;       // the accent
    "power-deep": string;
    "on-power": string;  // text on the accent
    run: string;         // "running" status
    ok: string;          // "passed" status
};

export const PALETTES: Palette[] = [
  {
    id: "system",
    name: "System",
    note: "Clean, follows your light or dark setting",
    pop: false,
    colors: {
      rack: "#000000", panel: "#0a0a0a", sunken: "#050505", line: "#1f1f1f", "line-strong": "#333333",
      ink: "#ededed", muted: "#a1a1a1", power: "#ededed", "power-deep": "#ffffff", "on-power": "#0a0a0a",
      run: "#f5a623", ok: "#45d483",
    },
    lightColors: {
      rack: "#ffffff", panel: "#fafafa", sunken: "#f5f5f5", line: "#eaeaea", "line-strong": "#d4d4d4",
      ink: "#171717", muted: "#666666", power: "#171717", "power-deep": "#000000", "on-power": "#ffffff",
      run: "#9a4d00", ok: "#0a7a3e",
    },
  },
  {
    id: "big-blue",
    name: "Big Blue",
    note: "Cobalt and signal yellow",
    colors: {
      rack: "#1431d1", panel: "#1027b0", sunken: "#0d2199", line: "#3550e3", "line-strong": "#5c74f0",
      ink: "#ffffff", muted: "#c5cdff", power: "#ffe14a", "power-deep": "#f2c500", "on-power": "#0d1c80",
      run: "#ffb877", ok: "#7dffc6",
    },
  },
  {
    id: "jeepney",
    name: "Jeepney",
    note: "Hot pink, chrome yellow, midnight",
    colors: {
      rack: "#1b0a2b", panel: "#28113d", sunken: "#150823", line: "#3f1e5a", "line-strong": "#5e2f82",
      ink: "#fff3fa", muted: "#d4b8e3", power: "#ff2e6c", "power-deep": "#d6144f", "on-power": "#1b0a2b",
      run: "#ffd23f", ok: "#3fe3b8",
    },
  },
  {
    id: "night-shift",
    name: "Night shift",
    note: "Amber CRT on a dark console",
    colors: {
      rack: "#120d05", panel: "#1d160a", sunken: "#0d0903", line: "#3b2c12", "line-strong": "#5c451b",
      ink: "#ffeccb", muted: "#c9ad7c", power: "#ffb000", "power-deep": "#d68f00", "on-power": "#1a1204",
      run: "#ff6a2b", ok: "#bde65e",
    },
  },
  {
    id: "kalamansi",
    name: "Kalamansi",
    note: "Citrus lime on deep green",
    colors: {
      rack: "#0b2419", panel: "#113224", sunken: "#091d14", line: "#1e4a37", "line-strong": "#2e6950",
      ink: "#f1fcea", muted: "#a6cab6", power: "#c9f53c", "power-deep": "#a5d81a", "on-power": "#0b2419",
      run: "#ffb54a", ok: "#5fe6c4",
    },
  },
  {
    id: "daylight",
    name: "Daylight",
    note: "Light, with a signal-red accent",
    light: true,
    colors: {
      rack: "#edf0fb", panel: "#ffffff", sunken: "#e1e5f7", line: "#c8cfec", "line-strong": "#98a2d4",
      ink: "#0c0f2c", muted: "#4a5077", power: "#cc250d", "power-deep": "#a81d08", "on-power": "#ffffff",
      run: "#8f5000", ok: "#00744c",
    },
  },
  {
    id: "rack-slate",
    name: "Rack slate",
    note: "The quiet original",
    colors: {
      rack: "#0f1923", panel: "#16222e", sunken: "#121d27", line: "#263544", "line-strong": "#36495b",
      ink: "#e6edf3", muted: "#93a4b3", power: "#6e9bff", "power-deep": "#2f5fd0", "on-power": "#0f1923",
      run: "#f2b544", ok: "#45d19a",
    },
  },
];

export const DEFAULT_PALETTE = PALETTES[0].id;

/** CSS that sets every palette's variables under :root[data-theme="id"]. */
export function paletteCss(): string {
  const vars = (c: Colors) => Object.entries(c).map(([k, v]) => `--color-${k}:${v};`).join("");
  return PALETTES.map((p) => {
    const sel = `:root[data-theme="${p.id}"]`;
    const pop = p.pop === false ? "--pop:0;--frame:var(--color-line-strong);" : "--pop:1;--frame:var(--color-ink);";
    let css = `${sel}{${vars(p.colors)}${pop}color-scheme:${p.light ? "light" : "dark"};}`;
    if (p.lightColors) css += `@media (prefers-color-scheme: light){${sel}{${vars(p.lightColors)}color-scheme:light;}}`;
    return css;
  }).join("\n");
}
