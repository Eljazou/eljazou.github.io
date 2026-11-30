/** Scene colours per theme; kept in sync with the CSS variables in index.css. */
import { Color } from 'three'

export const palettes = {
  dark: { base: new Color('#07080a'), a: new Color('#c4ff3a'), b: new Color('#ff2d87'), additive: true, intensity: 1 },
  light: { base: new Color('#ecebe4'), a: new Color('#2f5a00'), b: new Color('#d10f68'), additive: false, intensity: 0.8 },
}
