import { useMemo, useRef, type ReactNode } from 'react';
import {
  View, Text as NText, Image, ScrollView, ScrollViewContent,
  TapGestureRecognizer, LongPressGestureRecognizer, GestureRecognizerState, AnimationCurve,
  useSafeAreaInsets,
  type ViewProps, type TextProps as NTextProps, type ImageProps, type ScrollViewProps,
} from 'nitro-ui-renderer';
import {
  splitProps, buildViewProps, resolveText, transformText, resolveColor,
  type UtilityProps, type TextUtilityProps,
} from './resolve';
import type { ColorValue } from './tokens';

type NativeView = Parameters<NonNullable<TapGestureRecognizer['onTap']>>[1];

// ─── Box / Row / Col ──────────────────────────────────────────────────────────

export type BoxProps = UtilityProps & ViewProps & { ref?: any };

/** View with utility props. `layout` / `style` props still work and win over utilities. */
export function Box(props: BoxProps) {
  const { util, rest } = splitProps(props);
  if (util.hidden) return null;
  const { layout, style, ...native } = rest;
  return <View {...native} {...buildViewProps(util, layout, style)} />;
}

/** Box with flexDirection: 'row'. */
export function Row(props: BoxProps) {
  return <Box flexRow {...props} />;
}

/** Box with flexDirection: 'column' (the default). */
export function Col(props: BoxProps) {
  return <Box flexCol {...props} />;
}
export const Stack = Col;

/** Flexible empty space (flex: 1) or a fixed spacer when `size` is given. */
export function Spacer(props: BoxProps) {
  return <Box flex1={props.size === undefined && props.w === undefined && props.h === undefined} {...props} />;
}

// ─── Text ─────────────────────────────────────────────────────────────────────

export type TextComponentProps = UtilityProps & TextUtilityProps &
  Omit<NTextProps, 'color' | 'fontSize' | 'fontWeight' | 'lineHeight' | 'textAlign' | 'children'> & {
    children?: string | number | (string | number)[];
    ref?: any;
  };

/** Text with utility + typography props. Children must be strings/numbers (NitroUI Text has no nested views). */
export function Text(props: TextComponentProps) {
  const { util, rest } = splitProps(props);
  if (util.hidden) return null;
  const { layout, style, children, text, ...native } = rest;
  const raw = text ?? (Array.isArray(children) ? children.join('') : children);
  const content = raw === undefined || raw === null ? undefined : transformText(String(raw), util);
  return (
    <NText
      {...native}
      {...resolveText(util)}
      {...buildViewProps(util, layout, style, false)}
      text={content}
    />
  );
}

// ─── Pressable ────────────────────────────────────────────────────────────────

export type PressableComponentProps = BoxProps & {
  onPress?: (view: NativeView) => void;
  onLongPress?: (view: NativeView) => void;
  /** Opacity while pressed. Default 0.6. Set 1 to disable. */
  activeOpacity?: number;
  /** Scale while pressed, e.g. 0.97. Default 1. */
  activeScale?: number;
  /** Long press threshold in seconds. Default 0.5. */
  longPressDuration?: number;
  disabled?: boolean;
  children?: ReactNode;
};

/** Box that handles taps with native gesture recognizers and animates press feedback on the UI thread. */
export function Pressable({
  onPress, onLongPress, activeOpacity = 0.6, activeScale = 1, longPressDuration = 0.5, disabled,
  ...props
}: PressableComponentProps) {
  const cb = useRef({ onPress, onLongPress, activeOpacity, activeScale, disabled });
  cb.current = { onPress, onLongPress, activeOpacity, activeScale, disabled };
  const baseOpacity = props.opacity ?? 1;

  const recognizers = useMemo(() => {
    const feedback = (view: NativeView, down: boolean) => {
      const { activeOpacity: o, activeScale: s } = cb.current;
      view.animate(down ? 0.08 : 0.18, AnimationCurve.EaseOut, () => {
        view.opacity = down ? o * baseOpacity : baseOpacity;
        if (s !== 1) view.setScale(down ? s : 1, down ? s : 1, 1);
      }).startAnimation();
    };
    // A zero-duration long press tracks touch down / up so we can show feedback.
    const press = new LongPressGestureRecognizer();
    press.minimumPressDuration = 0;
    let pressedAt = 0;
    let longFired = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    press.onLongPress = (r, view) => {
      if (cb.current.disabled) return;
      if (r.state === GestureRecognizerState.Began) {
        pressedAt = Date.now();
        longFired = false;
        feedback(view, true);
        if (cb.current.onLongPress) {
          timer = setTimeout(() => { longFired = true; cb.current.onLongPress?.(view); }, longPressDuration * 1000);
        }
      } else if (r.state === GestureRecognizerState.Ended || r.state === GestureRecognizerState.Cancelled
        || r.state === GestureRecognizerState.Failed) {
        if (timer) clearTimeout(timer);
        feedback(view, false);
        if (r.state === GestureRecognizerState.Ended && !longFired && pressedAt) cb.current.onPress?.(view);
        pressedAt = 0;
      }
    };
    return [press];
  }, [longPressDuration, baseOpacity]);

  return (
    <Box
      {...props}
      opacity={disabled ? baseOpacity * 0.5 : props.opacity}
      gestureRecognizers={[...recognizers, ...(props.gestureRecognizers ?? [])]}
    />
  );
}

/** Simple tap-only helper: returns memoized recognizers for any NitroUI view. */
export function useTap(onTap: (view: NativeView) => void, taps = 1) {
  const ref = useRef(onTap);
  ref.current = onTap;
  return useMemo(() => {
    const t = new TapGestureRecognizer();
    t.numberOfTapsRequired = taps;
    t.onTap = (_r, v) => ref.current(v);
    return [t];
  }, [taps]);
}

// ─── ScrollBox ────────────────────────────────────────────────────────────────

export type ScrollBoxProps = UtilityProps & Omit<ScrollViewProps, 'children'> & {
  /** Utility props applied to the inner content container. */
  contentProps?: UtilityProps;
  /** Horizontal scroll. */
  horizontal?: boolean;
  /** Hide the scroll indicator(s). */
  hideIndicator?: boolean;
  children?: ReactNode;
};

/** ScrollView + ScrollViewContent. Utility props style the scroll view; `contentProps` style the content. */
export function ScrollBox({ contentProps, horizontal, hideIndicator, children, ...props }: ScrollBoxProps) {
  const { util, rest } = splitProps(props);
  const { layout, style, ...native } = rest;
  const content = splitProps({ ...(horizontal ? { flexRow: true } : null), ...contentProps }).util;
  return (
    <ScrollView
      {...native}
      showsVerticalScrollIndicator={hideIndicator ? false : native.showsVerticalScrollIndicator}
      showsHorizontalScrollIndicator={hideIndicator ? false : native.showsHorizontalScrollIndicator}
      {...buildViewProps(util, layout, style, false)}
    >
      <ScrollViewContent {...buildViewProps(content, undefined, undefined, false)}>{children}</ScrollViewContent>
    </ScrollView>
  );
}

// ─── SafeBox ──────────────────────────────────────────────────────────────────

export type SafeBoxProps = BoxProps & {
  /** Edges to pad. Default all. */
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
};

/** Box padded by the safe-area insets (plus any p/px/py you pass on top of them). */
export function SafeBox({ edges = ['top', 'bottom', 'left', 'right'], layout, ...props }: SafeBoxProps) {
  const insets = useSafeAreaInsets();
  const inset: Record<string, number> = {};
  if (edges.includes('top')) inset.paddingTop = insets.top;
  if (edges.includes('bottom')) inset.paddingBottom = insets.bottom;
  if (edges.includes('left')) inset.paddingLeft = insets.left;
  if (edges.includes('right')) inset.paddingRight = insets.right;
  return <Box flex1 {...props} layout={{ ...inset, ...layout }} />;
}

// ─── Img ──────────────────────────────────────────────────────────────────────

export type ImgProps = UtilityProps & ImageProps & {
  /** Tint every opaque pixel (icons). */
  tint?: ColorValue;
  ref?: any;
};

/** Image with utility props. `image` accepts an imported asset, an ImageLoader, or an SF/Material symbol. */
export function Img(props: ImgProps) {
  const { util, rest } = splitProps(props);
  if (util.hidden) return null;
  const { layout, style, tint, ...native } = rest;
  const built = buildViewProps(util, layout, style, false);
  if (tint !== undefined) (built.style as any).tintColor = resolveColor(tint);
  return <Image {...(native as ImageProps)} {...built} />;
}

// ─── GradientBox ──────────────────────────────────────────────────────────────

export type GradientBoxProps = BoxProps & { colors: readonly ColorValue[] };

/** Box with a native linear-gradient background. */
export function GradientBox({ colors, ...props }: GradientBoxProps) {
  return <Box gradient={colors} {...props} />;
}

// ─── GradientButton ───────────────────────────────────────────────────────────

export type GradientButtonProps = Omit<PressableComponentProps, 'left' | 'right'> & {
  title?: string;
  colors?: readonly ColorValue[];
  textColor?: ColorValue;
  left?: ReactNode;
  right?: ReactNode;
};

/** Pressable pill with a gradient background and a centered title. */
export function GradientButton({
  title, colors = ['indigo.500', 'violet.500'], textColor = 'white', left, right, children, ...props
}: GradientButtonProps) {
  return (
    <Pressable
      flexRow itemsCenter justifyCenter gap="2" px="6" h={48} rounded="full" gradient={colors}
      gradientDir="horizontal" activeScale={0.97} activeOpacity={0.85}
      {...props}
    >
      {left}
      {title !== undefined ? <Text color={textColor} semibold fontSize="base">{title}</Text> : children}
      {right}
    </Pressable>
  );
}
