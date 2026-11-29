// Mismos valores que src/app/globals.css (una prueba lo exige).
// Un estudio de marca puede cambiar estos dos archivos sin tocar componentes.

export interface ThemeTokens {
  background: string;
  surface: string;
  surfaceRaised: string;
  fg: string;
  fgBody: string;
  fgMuted: string;
  fgSubtle: string;
  primary: string;
  primaryFg: string;
  primaryHover: string;
  accent: string;
  accentFg: string;
  band: string;
  bandFg: string;
  nextSurface: string;
  nextFg: string;
  border: string;
  borderStrong: string;
  focus: string;
  success: string;
  warning: string;
  danger: string;
  info: string;
  successBg: string;
  warningBg: string;
  dangerBg: string;
  infoBg: string;
  tLime: string;
  tBlue: string;
  tPeach: string;
  tSand: string;
  tLilac: string;
  tMorning: string;
  tAfternoon: string;
  tNight: string;
  sceneSkyMorning: string;
  sceneSkyAfternoon: string;
  sceneSkyNight: string;
  sceneSun: string;
  sceneMoon: string;
  sceneRoof: string;
  sceneWall: string;
  sceneWindow: string;
  sceneGrass: string;
  sceneTree: string;
  sceneDoor: string;
}

export type ThemeName = "light" | "dark";
export type TokenName = keyof ThemeTokens;

export const tokens: Record<ThemeName, ThemeTokens> = {
  light: {
    background: "#f4f8f1",
    surface: "#dfedd9",
    surfaceRaised: "#ffffff",
    fg: "#041b0f",
    fgBody: "#193124",
    fgMuted: "#3e5345",
    fgSubtle: "#516356",
    primary: "#004b2a",
    primaryFg: "#f7faf1",
    primaryHover: "#00391d",
    accent: "#b0e562",
    accentFg: "#041b0f",
    band: "#002a16",
    bandFg: "#f4f8f1",
    nextSurface: "#004b2a",
    nextFg: "#f7faf1",
    border: "#ccd9c5",
    borderStrong: "#5c6e61",
    focus: "#004b2a",
    success: "#0b5d2a",
    warning: "#7e4f04",
    danger: "#a12721",
    info: "#1a5b82",
    successBg: "#d1f0c1",
    warningBg: "#fae6bb",
    dangerBg: "#ffdedb",
    infoBg: "#d6ecf9",
    tLime: "#d8f3ba",
    tBlue: "#c7e7f7",
    tPeach: "#ffdcc8",
    tSand: "#f3e7ce",
    tLilac: "#e8e0f9",
    tMorning: "#e0f4c9",
    tAfternoon: "#ffdfd0",
    tNight: "#cfebec",
    sceneSkyMorning: "#c7e7f7",
    sceneSkyAfternoon: "#ffdfd0",
    sceneSkyNight: "#1f2d4c",
    sceneSun: "#f7cc4b",
    sceneMoon: "#ede5c7",
    sceneRoof: "#b36139",
    sceneWall: "#ffffff",
    sceneWindow: "#f6d476",
    sceneGrass: "#a4d76a",
    sceneTree: "#15632f",
    sceneDoor: "#004b2a",
  },
  dark: {
    background: "#0f1712",
    surface: "#17221c",
    surfaceRaised: "#212e26",
    fg: "#ebf1e6",
    fgBody: "#d2dbce",
    fgMuted: "#b6c2b3",
    fgSubtle: "#9ba99b",
    primary: "#7cd591",
    primaryFg: "#0f1712",
    primaryHover: "#9ee6a0",
    accent: "#b4e373",
    accentFg: "#0f1712",
    band: "#0e2b1b",
    bandFg: "#ebf1e6",
    nextSurface: "#0e2b1b",
    nextFg: "#ebf1e6",
    border: "#2f3c34",
    borderStrong: "#829184",
    focus: "#b4e373",
    success: "#7cd591",
    warning: "#edbb64",
    danger: "#f49286",
    info: "#88bfe6",
    successBg: "#1c3422",
    warningBg: "#3c2e14",
    dangerBg: "#462623",
    infoBg: "#1d3343",
    tLime: "#31401d",
    tBlue: "#223b4a",
    tPeach: "#4b3122",
    tSand: "#3f3726",
    tLilac: "#3b3448",
    tMorning: "#303d20",
    tAfternoon: "#4a3127",
    tNight: "#213d42",
    sceneSkyMorning: "#223b4a",
    sceneSkyAfternoon: "#4a3127",
    sceneSkyNight: "#1f2d4c",
    sceneSun: "#edbb64",
    sceneMoon: "#ede5c7",
    sceneRoof: "#77432b",
    sceneWall: "#3f4b44",
    sceneWindow: "#f1c45e",
    sceneGrass: "#1f4127",
    sceneTree: "#397949",
    sceneDoor: "#0c2518",
  },
};

/** Nombre de la variable CSS de un token: `fgMuted` → `--fg-muted`. */
export function cssVariableName(token: TokenName): string {
  return `--${token.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;
}

function channelToLinear(channel: number): number {
  const value = channel / 255;
  return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(hex: string): number {
  const match = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  if (!match) {
    throw new Error(`Color inválido: ${hex}`);
  }
  const [r, g, b] = match
    .slice(1)
    .map((pair) => channelToLinear(Number.parseInt(pair, 16)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Razón de contraste WCAG 2.x entre dos colores hex (de 1 a 21). */
export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export interface ContrastPair {
  fg: TokenName;
  bg: TokenName;
  /** 4.5 para texto; 3 para bordes de control y anillo de foco. */
  min: 4.5 | 3;
}

const onPage: TokenName[] = ["background", "surface"];

export const contrastPairs: ContrastPair[] = [
  ...(["fg", "fgMuted", "fgSubtle", "primary"] as const).flatMap((fg) =>
    onPage.map((bg) => ({ fg, bg, min: 4.5 as const })),
  ),
  { fg: "primaryFg", bg: "primary", min: 4.5 },
  { fg: "primaryFg", bg: "primaryHover", min: 4.5 },
  ...(["success", "warning", "danger", "info"] as const).flatMap((fg) =>
    [...onPage, `${fg}Bg` as TokenName].map((bg) => ({
      fg,
      bg,
      min: 4.5 as const,
    })),
  ),
  ...(["borderStrong", "focus"] as const).flatMap((fg) =>
    onPage.map((bg) => ({ fg, bg, min: 3 as const })),
  ),
  // Verde: cards, body text, the lime accent, the deep band and the task tints.
  ...onPage.map((bg) => ({ fg: "fgBody" as const, bg, min: 4.5 as const })),
  ...(["fg", "fgBody", "fgMuted", "fgSubtle", "primary"] as const).map(
    (fg) => ({ fg, bg: "surfaceRaised" as const, min: 4.5 as const }),
  ),
  { fg: "accentFg", bg: "accent", min: 4.5 },
  { fg: "bandFg", bg: "band", min: 4.5 },
  { fg: "accent", bg: "band", min: 4.5 },
  // "Lo siguiente": texto, botón lima y anillo de foco lima sobre su bloque.
  { fg: "nextFg", bg: "nextSurface", min: 4.5 },
  { fg: "accentFg", bg: "accent", min: 4.5 },
  { fg: "accent", bg: "nextSurface", min: 4.5 },
  ...(
    [
      "tLime",
      "tBlue",
      "tPeach",
      "tSand",
      "tLilac",
      "tMorning",
      "tAfternoon",
      "tNight",
    ] as const
  ).flatMap((bg) =>
    (["fg", "fgMuted"] as const).map((fg) => ({
      fg,
      bg,
      min: 4.5 as const,
    })),
  ),
];
