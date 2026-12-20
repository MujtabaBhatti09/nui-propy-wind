import type { ViewProps, LayoutLength, Corner, TextProps } from 'nitro-ui-renderer';
import {
  colors, spacing, fontSizeScale, fontWeightScale, radiusScale, shadowScale,
  type ColorValue, type SpacingValue, type RadiusValue, type ShadowValue,
  type FontSizeValue, type FontWeightToken,
} from './tokens';

type Layout = NonNullable<ViewProps['layout']>;
type Style = NonNullable<ViewProps['style']> & { boxShadow?: readonly any[] };

/** Layout utility props: become NitroUI `layout`. */
export interface LayoutUtilityProps {
  /** flex: 1 */ flex1?: boolean;
  /** flexDirection: 'row' */ flexRow?: boolean;
  /** flexDirection: 'column' */ flexCol?: boolean;
  /** flexDirection: 'row-reverse' */ flexRowReverse?: boolean;
  /** flexDirection: 'column-reverse' */ flexColReverse?: boolean;
  /** flexWrap: 'wrap' */ flexWrap?: boolean;
  /** flexGrow: 1 */ flexGrow?: boolean;
  /** flexShrink: 1 */ flexShrink?: boolean;
  /** flexShrink: 0 */ shrink0?: boolean;
  /** Raw flex value */ flex?: number;

  /** justifyContent: 'flex-start' */ justifyStart?: boolean;
  /** justifyContent: 'flex-end' */ justifyEnd?: boolean;
  /** justifyContent: 'center' */ justifyCenter?: boolean;
  /** justifyContent: 'space-between' */ justifyBetween?: boolean;
  /** justifyContent: 'space-around' */ justifyAround?: boolean;
  /** justifyContent: 'space-evenly' */ justifyEvenly?: boolean;

  /** alignItems: 'flex-start' */ itemsStart?: boolean;
  /** alignItems: 'flex-end' */ itemsEnd?: boolean;
  /** alignItems: 'center' */ itemsCenter?: boolean;
  /** alignItems: 'stretch' */ itemsStretch?: boolean;
  /** alignItems: 'baseline' */ itemsBaseline?: boolean;

  /** alignSelf: 'flex-start' */ selfStart?: boolean;
  /** alignSelf: 'flex-end' */ selfEnd?: boolean;
  /** alignSelf: 'center' */ selfCenter?: boolean;
  /** alignSelf: 'stretch' */ selfStretch?: boolean;

  /** position: 'absolute' */ absolute?: boolean;
  /** position: 'relative' */ relative?: boolean;
  /** overflow */ overflow?: 'hidden' | 'visible' | 'scroll';
  /** Render nothing */ hidden?: boolean;

  /** padding */ p?: SpacingValue;
  /** paddingHorizontal */ px?: SpacingValue;
  /** paddingVertical */ py?: SpacingValue;
  /** paddingTop */ pt?: SpacingValue;
  /** paddingBottom */ pb?: SpacingValue;
  /** paddingLeft */ pl?: SpacingValue;
  /** paddingRight */ pr?: SpacingValue;
  /** margin */ m?: SpacingValue;
  /** marginHorizontal */ mx?: SpacingValue;
  /** marginVertical */ my?: SpacingValue;
  /** marginTop */ mt?: SpacingValue;
  /** marginBottom */ mb?: SpacingValue;
  /** marginLeft */ ml?: SpacingValue;
  /** marginRight */ mr?: SpacingValue;
  /** gap */ gap?: SpacingValue;
  /** columnGap */ gapX?: SpacingValue;
  /** rowGap */ gapY?: SpacingValue;

  /** width */ w?: SpacingValue;
  /** height */ h?: SpacingValue;
  /** minWidth */ minW?: SpacingValue;
  /** minHeight */ minH?: SpacingValue;
  /** maxWidth */ maxW?: SpacingValue;
  /** maxHeight */ maxH?: SpacingValue;
  /** width + height */ size?: SpacingValue;
  /** aspectRatio */ aspect?: number;

  /** top */ top?: SpacingValue;
  /** bottom */ bottom?: SpacingValue;
  /** left */ left?: SpacingValue;
  /** right */ right?: SpacingValue;
  /** top + right + bottom + left */ inset?: SpacingValue;

  /** borderWidth (uniform; NitroUI has no per-side borders) */ border?: number;
}

/** Visual utility props: become NitroUI `style`. */
export interface VisualUtilityProps {
  /** background — 'blue.500' | '#fff' | 0xRRGGBBAA */ bg?: ColorValue;
  /** Linear gradient background (overrides bg). */
  gradient?: readonly ColorValue[];
  /** Gradient direction. Default 'vertical'. */
  gradientDir?: 'vertical' | 'horizontal' | 'diagonal';
  /** borderColor (defaults to gray.200 when `border` is set) */ borderColor?: ColorValue;
  /** opacity 0–1 */ opacity?: number;
  /** cornerRadius — 'md' | 'xl' | 'full' | number */ rounded?: RadiusValue;
  /** Round top corners only */ roundedT?: RadiusValue;
  /** Round bottom corners only */ roundedB?: RadiusValue;
  /** Round left corners only */ roundedL?: RadiusValue;
  /** Round right corners only */ roundedR?: RadiusValue;
  /** iOS-style continuous corners */ squircle?: boolean;
  /** boxShadow preset */ shadow?: ShadowValue;
  /** translateX */ x?: number;
  /** translateY */ y?: number;
  /** scale */ scale?: number;
  /** rotate (degrees) */ rotate?: number;
}

/** Typography utility props (Text only). */
export interface TextUtilityProps {
  /** text color */ color?: ColorValue;
  /** 'xs' … '7xl' | number */ fontSize?: FontSizeValue;
  /** Weight name or '100'–'900' (mapped to regular/medium/semibold/bold) */ fontWeight?: FontWeightToken;
  /** lineHeight */ lineHeight?: number;
  /** textAlign: 'start' */ textLeft?: boolean;
  /** textAlign: 'center' */ textCenter?: boolean;
  /** textAlign: 'end' */ textRight?: boolean;
  /** textAlign: 'justify' */ textJustify?: boolean;
  /** fontWeight: bold */ bold?: boolean;
  /** fontWeight: semibold */ semibold?: boolean;
  /** fontWeight: medium */ medium?: boolean;
  /** Upper-case the text */ uppercase?: boolean;
  /** Lower-case the text */ lowercase?: boolean;
  /** Capitalize each word */ capitalize?: boolean;
}

export type UtilityProps = LayoutUtilityProps & VisualUtilityProps;

export function resolveColor(v?: ColorValue): string | number | undefined {
  if (v === undefined || v === null) return undefined;
  if (typeof v === 'number') return v;
  if (v === 'white' || v === 'black' || v === 'transparent') return colors[v as 'white'];
  const m = /^([a-z]+)\.(\d+)$/.exec(v);
  if (m) return (colors as any)[m[1]]?.[m[2]] ?? v;
  return v;
}

export function resolveSpacing(v?: SpacingValue): LayoutLength | undefined {
  if (v === undefined) return undefined;
  if (typeof v === 'number') return v;
  if (v.endsWith('%')) return v as `${number}%`;
  if (v.endsWith('px')) return parseFloat(v);
  const t = spacing[v];
  if (t !== undefined) return t;
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : undefined;
}

export function resolveRadius(v?: RadiusValue): number | undefined {
  if (v === undefined) return undefined;
  const t = (radiusScale as Record<string | number, number>)[v as any];
  if (t !== undefined) return t;
  const n = typeof v === 'number' ? v : parseFloat(v);
  return Number.isFinite(n) ? n : undefined;
}

const LAYOUT_FLAGS: Record<string, [keyof Layout, any]> = {
  flex1: ['flex', 1], flexRow: ['flexDirection', 'row'], flexCol: ['flexDirection', 'column'],
  flexRowReverse: ['flexDirection', 'row-reverse'], flexColReverse: ['flexDirection', 'column-reverse'],
  flexWrap: ['flexWrap', 'wrap'], flexGrow: ['flexGrow', 1], flexShrink: ['flexShrink', 1], shrink0: ['flexShrink', 0],
  justifyStart: ['justifyContent', 'flex-start'], justifyEnd: ['justifyContent', 'flex-end'],
  justifyCenter: ['justifyContent', 'center'], justifyBetween: ['justifyContent', 'space-between'],
  justifyAround: ['justifyContent', 'space-around'], justifyEvenly: ['justifyContent', 'space-evenly'],
  itemsStart: ['alignItems', 'flex-start'], itemsEnd: ['alignItems', 'flex-end'], itemsCenter: ['alignItems', 'center'],
  itemsStretch: ['alignItems', 'stretch'], itemsBaseline: ['alignItems', 'baseline'],
  selfStart: ['alignSelf', 'flex-start'], selfEnd: ['alignSelf', 'flex-end'],
  selfCenter: ['alignSelf', 'center'], selfStretch: ['alignSelf', 'stretch'],
  absolute: ['position', 'absolute'], relative: ['position', 'relative'],
};

const LAYOUT_SPACING: Record<string, (keyof Layout)[]> = {
  p: ['padding'], px: ['paddingHorizontal'], py: ['paddingVertical'], pt: ['paddingTop'], pb: ['paddingBottom'],
  pl: ['paddingLeft'], pr: ['paddingRight'], m: ['margin'], mx: ['marginHorizontal'], my: ['marginVertical'],
  mt: ['marginTop'], mb: ['marginBottom'], ml: ['marginLeft'], mr: ['marginRight'],
  gap: ['gap'], gapX: ['columnGap'], gapY: ['rowGap'],
  w: ['width'], h: ['height'], minW: ['minWidth'], minH: ['minHeight'], maxW: ['maxWidth'], maxH: ['maxHeight'],
  size: ['width', 'height'], inset: ['top', 'right', 'bottom', 'left'],
  top: ['top'], bottom: ['bottom'], left: ['left'], right: ['right'],
};

const VISUAL_KEYS = ['bg', 'gradient', 'gradientDir', 'borderColor', 'opacity', 'rounded', 'roundedT', 'roundedB',
  'roundedL', 'roundedR', 'squircle', 'shadow', 'x', 'y', 'scale', 'rotate'];
const TEXT_KEYS = ['color', 'fontSize', 'fontWeight', 'lineHeight', 'textLeft', 'textCenter', 'textRight',
  'textJustify', 'bold', 'semibold', 'medium', 'uppercase', 'lowercase', 'capitalize'];
const OTHER_LAYOUT_KEYS = ['flex', 'overflow', 'hidden', 'aspect', 'border'];

/** Every utility prop name; used to strip them before passing the rest to NitroUI. */
export const UTILITY_KEYS = new Set<string>([
  ...Object.keys(LAYOUT_FLAGS), ...Object.keys(LAYOUT_SPACING), ...VISUAL_KEYS, ...TEXT_KEYS, ...OTHER_LAYOUT_KEYS,
]);

export function resolveLayout(p: LayoutUtilityProps): Layout {
  const l: Record<string, any> = {};
  for (const k in LAYOUT_FLAGS) if ((p as any)[k]) { const [key, v] = LAYOUT_FLAGS[k]; l[key] = v; }
  if (p.flex !== undefined) l.flex = p.flex;
  for (const k in LAYOUT_SPACING) {
    const v = (p as any)[k];
    if (v !== undefined) for (const key of LAYOUT_SPACING[k]) l[key] = resolveSpacing(v);
  }
  if (p.overflow) l.overflow = p.overflow;
  if (p.aspect !== undefined) l.aspectRatio = p.aspect;
  if (p.border !== undefined) l.borderWidth = p.border;
  return l as Layout;
}

const GRADIENT_DIR = {
  vertical: [{ x: 0.5, y: 0 }, { x: 0.5, y: 1 }],
  horizontal: [{ x: 0, y: 0.5 }, { x: 1, y: 0.5 }],
  diagonal: [{ x: 0, y: 0 }, { x: 1, y: 1 }],
} as const;

const CORNERS: Record<string, Corner[]> = {
  roundedT: ['topLeft', 'topRight'], roundedB: ['bottomLeft', 'bottomRight'],
  roundedL: ['topLeft', 'bottomLeft'], roundedR: ['topRight', 'bottomRight'],
};

export function resolveVisual(p: VisualUtilityProps & { border?: number }): Style {
  const s: Record<string, any> = {};
  if (p.gradient && p.gradient.length) {
    const [start, end] = GRADIENT_DIR[p.gradientDir ?? 'vertical'];
    s.background = { type: 'linear-gradient', colors: p.gradient.map(c => resolveColor(c)!), start, end };
  } else if (p.bg !== undefined) s.background = resolveColor(p.bg);
  if (p.borderColor !== undefined) s.borderColor = resolveColor(p.borderColor);
  else if (p.border) s.borderColor = colors.gray[200];
  if (p.opacity !== undefined) s.opacity = p.opacity;
  if (p.rounded !== undefined) s.cornerRadius = resolveRadius(p.rounded);
  for (const k in CORNERS) {
    const v = (p as any)[k];
    if (v !== undefined) {
      s.cornerRadius = resolveRadius(v);
      s.maskedCorners = [...new Set([...(s.maskedCorners ?? []), ...CORNERS[k]])];
    }
  }
  if (p.squircle) s.cornerCurve = 'continuous';
  if (p.shadow) s.boxShadow = shadowScale[p.shadow];
  if (p.x !== undefined) s.translateX = p.x;
  if (p.y !== undefined) s.translateY = p.y;
  if (p.scale !== undefined) s.scale = p.scale;
  if (p.rotate !== undefined) s.rotate = p.rotate;
  return s as Style;
}

type TextBits = Pick<TextProps, 'color' | 'fontSize' | 'fontWeight' | 'lineHeight' | 'textAlign'>;

export function resolveText(p: TextUtilityProps): TextBits {
  const t: Record<string, any> = {};
  if (p.color !== undefined) t.color = resolveColor(p.color);
  if (p.fontSize !== undefined) {
    const tok = (fontSizeScale as Record<string, { fontSize: number; lineHeight: number }>)[p.fontSize as any];
    if (tok) { t.fontSize = tok.fontSize; t.lineHeight = tok.lineHeight; }
    else t.fontSize = Number(p.fontSize);
  }
  if (p.fontWeight !== undefined) t.fontWeight = fontWeightScale[p.fontWeight] ?? 'regular';
  if (p.medium) t.fontWeight = 'medium';
  if (p.semibold) t.fontWeight = 'semibold';
  if (p.bold) t.fontWeight = 'bold';
  if (p.lineHeight !== undefined) t.lineHeight = p.lineHeight;
  if (p.textLeft) t.textAlign = 'start';
  if (p.textCenter) t.textAlign = 'center';
  if (p.textRight) t.textAlign = 'end';
  if (p.textJustify) t.textAlign = 'justify';
  return t as TextBits;
}

export function transformText(s: string, p: TextUtilityProps): string {
  if (p.uppercase) return s.toUpperCase();
  if (p.lowercase) return s.toLowerCase();
  if (p.capitalize) return s.replace(/\b\w/g, c => c.toUpperCase());
  return s;
}

/** Splits utility props from the rest. */
export function splitProps<P extends Record<string, any>>(props: P) {
  const util: Record<string, any> = {};
  const rest: Record<string, any> = {};
  for (const k in props) (UTILITY_KEYS.has(k) ? util : rest)[k] = props[k];
  return { util, rest };
}

/** Merge resolved utilities with an explicit `layout`/`style` prop (explicit wins). */
export function buildViewProps(util: Record<string, any>, layout?: object, style?: object, viewOnly = true): { layout: Layout; style: any } {
  const s: Record<string, any> = { ...resolveVisual(util), ...style };
  if (!viewOnly) {
    delete s.boxShadow;
    if (s.background && typeof s.background === 'object') s.background = s.background.colors?.[0];
  }
  return { layout: { ...resolveLayout(util), ...layout } as Layout, style: s };
}
