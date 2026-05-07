export type RenderMode = "classic" | "color" | "unicode" | "matrix" | "hybrid";
export type PreviewMode = "wipe" | "split";

export type AsciiCell = {
  char: string;
  r: number;
  g: number;
  b: number;
};

export type AsciiOutput = {
  text: string;
  html: string;
  width: number;
  height: number;
  cells: AsciiCell[];
};

export type StudioSettings = {
  mode: RenderMode;
  resolution: number;
  density: number;
  brightness: number;
  contrast: number;
  invert: boolean;
  edge: number;
  charset: string;
  terminalMode: boolean;
  previewMode: PreviewMode;
  zoom: number;
  showCode: boolean;
};
