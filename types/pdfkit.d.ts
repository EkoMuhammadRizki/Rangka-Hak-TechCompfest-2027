/**
 * pdfkit tidak menyertakan deklarasi TypeScript. Yang dipakai Rangka Hak
 * hanya `registerStdFonts` beserta metrik font standar, jadi cukup
 * dideklarasikan sebatas itu agar `tsc --noEmit` tetap bersih tanpa `any`.
 */
declare module "pdfkit" {
  /** Metrik satu font PostScript standar (bentuk internal pdfkit). */
  export interface StandardFontData {
    name: string;
    ascender: number;
    descender: number;
  }
  export function registerStdFonts(...fonts: StandardFontData[]): void;
}

declare module "pdfkit/standard-fonts/TimesRoman" {
  import type { StandardFontData } from "pdfkit";
  const font: StandardFontData;
  export default font;
}

declare module "pdfkit/standard-fonts/TimesBold" {
  import type { StandardFontData } from "pdfkit";
  const font: StandardFontData;
  export default font;
}

declare module "pdfkit/standard-fonts/TimesItalic" {
  import type { StandardFontData } from "pdfkit";
  const font: StandardFontData;
  export default font;
}

declare module "pdfkit/standard-fonts/TimesBoldItalic" {
  import type { StandardFontData } from "pdfkit";
  const font: StandardFontData;
  export default font;
}

declare module "pdfkit/standard-fonts/Helvetica" {
  import type { StandardFontData } from "pdfkit";
  const font: StandardFontData;
  export default font;
}

declare module "pdfkit/standard-fonts/HelveticaBold" {
  import type { StandardFontData } from "pdfkit";
  const font: StandardFontData;
  export default font;
}
