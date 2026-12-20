# nui-propy-wind

Tailwind-style utility props for [NitroUI](https://nitro-ui.com). You write `p="4" bg="blue.500" rounded="xl"` instead of hand-building `layout` and `style` objects. Every prop autocompletes in your editor (Ctrl+Space).

It is the NitroUI version of [`rn-propy-wind`](https://github.com/MujtabaBhatti09/rn-propy-wind). It uses the same tokens and prop names, so React Native screens port with minimal changes.



> [!WARNING]
> **Early release, not yet tested on a device.** NitroUI itself is brand new (December 2026). This package is built against the published NitroUI APIs and passes TypeScript checks, but it **has not been run in a real NitroUI app yet**. Expect rough edges.
>
> **Issues and contributors are very welcome.** If something doesn't render or behave as documented, please [open an issue](https://github.com/MujtabaBhatti09/nui-propy-wind/issues) with your NitroUI version, platform (iOS/Android) and a snippet. Pull requests with fixes, device screenshots or tests are appreciated. See [Contributing](#contributing).

> **New to NitroUI?** NitroUI is new (December 2026). Read the official docs first:
> [Docs](https://nitro-ui.com/docs) · [Installation](https://nitro-ui.com/docs/installation) · [Layout](https://nitro-ui.com/docs/layout) · [Gestures](https://nitro-ui.com/docs/gestures) · [Animations](https://nitro-ui.com/docs/animations)

```bash
bun add nui-propy-wind        # or npm i nui-propy-wind
```

Peer dependencies: `nitro-ui-renderer >= 0.6`, `react >= 19`.

## Quick start

```tsx
import { SafeBox, Col, Row, Text, Pressable, Img, GradientButton } from 'nui-propy-wind';

export function Profile() {
  return (
    <SafeBox bg="slate.50" px="4">
      <Col gap="4" p="4" bg="white" rounded="2xl" shadow="md">
        <Row itemsCenter gap="3">
          <Img image={avatar} size="12" rounded="full" />
          <Col flex1>
            <Text fontSize="lg" bold color="slate.900">Jane Doe</Text>
            <Text fontSize="sm" color="slate.500">Product designer</Text>
          </Col>
        </Row>
        <GradientButton title="Follow" onPress={() => follow()} />
      </Col>
    </SafeBox>
  );
}
```

## How values work

| You write | Meaning |
|---|---|
| `p="4"` | Spacing **token**: 4 × 4 = 16 px |
| `p={4}` | Raw **number**: 4 px |
| `w="50%"` | Percentage |
| `bg="blue.500"` | Palette token (22 palettes × 11 shades, plus `white`, `black` and `transparent`) |
| `bg="#0ea5e9"` / `bg={0x0EA5E9FF}` | Any CSS colour string or a 0xRRGGBBAA number |
| `rounded="xl"` / `rounded={10}` | Radius token / raw px |
| `fontSize="lg"` | Sets fontSize 18 and lineHeight 28 |

Pressing Ctrl+Space inside the quotes lists every valid token. You can still pass raw values.

## Components

| Component | Wraps | Notes |
|---|---|---|
| `Box` | `View` | All utility props. `layout` and `style` props still work and override utilities. |
| `Row` / `Col` (`Stack`) | `View` | Box with `flexRow` / `flexCol`. |
| `Spacer` | `View` | `flex: 1` by default. Pass `size`, `w` or `h` for a fixed spacer. |
| `Text` | `Text` | Utility props plus typography. Children must be strings or numbers (NitroUI Text cannot nest views). |
| `Pressable` | `View` + `LongPressGestureRecognizer` | `onPress`, `onLongPress`, `activeOpacity` (0.6), `activeScale` (1), `longPressDuration` (0.5 s), `disabled`. Feedback animates natively. |
| `ScrollBox` | `ScrollView` + `ScrollViewContent` | Utility props style the scroller. `contentProps` style the content. Also `horizontal` and `hideIndicator`. |
| `SafeBox` | `View` + `useSafeAreaInsets` | Pads by the safe area. Choose sides with `edges`. Defaults to `flex1`. |
| `Img` | `Image` | Utility props, plus `tint` (tintColor). `image` accepts an imported asset, an `ImageLoader` or a symbol. |
| `GradientBox` | `View` | `colors={['indigo.500','violet.500']}` gives a native linear gradient. |
| `GradientButton` | `Pressable` | `title`, `colors`, `textColor`, `left`, `right`. |

Hook: `useTap(onTap, taps?)` returns memoised `gestureRecognizers` for any NitroUI view.

## Utility props

**Layout** (maps to NitroUI `layout`)
- Flex: `flex1`, `flex`, `flexRow`, `flexCol`, `flexRowReverse`, `flexColReverse`, `flexWrap`, `flexGrow`, `flexShrink`, `shrink0`
- Justify: `justifyStart`, `justifyEnd`, `justifyCenter`, `justifyBetween`, `justifyAround`, `justifyEvenly`
- Align: `itemsStart`, `itemsEnd`, `itemsCenter`, `itemsStretch`, `itemsBaseline`, `selfStart`, `selfEnd`, `selfCenter`, `selfStretch`
- Position: `absolute`, `relative`, `top`, `right`, `bottom`, `left`, `inset`, `overflow`, `hidden` (renders nothing)
- Spacing: `p`, `px`, `py`, `pt`, `pb`, `pl`, `pr`, `m`, `mx`, `my`, `mt`, `mb`, `ml`, `mr`, `gap`, `gapX`, `gapY`
- Size: `w`, `h`, `size`, `minW`, `minH`, `maxW`, `maxH`, `aspect`
- Border: `border` (uniform width)

**Visual** (maps to NitroUI `style`)
- `bg`, `gradient`, `gradientDir` (`vertical` | `horizontal` | `diagonal`), `borderColor`, `opacity`
- `rounded`, `roundedT`, `roundedB`, `roundedL`, `roundedR`, `squircle` (continuous corners)
- `shadow` (`none` | `sm` | `md` | `lg` | `xl` | `2xl`)
- `x`, `y`, `scale`, `rotate` (degrees)

**Text**
- `color`, `fontSize`, `fontWeight`, `lineHeight`
- `textLeft`, `textCenter`, `textRight`, `textJustify`
- `bold`, `semibold`, `medium`
- `uppercase`, `lowercase`, `capitalize`

## Differences from rn-propy-wind

NitroUI is not React Native, so a few things behave differently:

- **No zIndex and no `display`.** Sibling order decides stacking, and `hidden` returns `null`.
- **No per-side border widths.** `border` is uniform; `borderTop`, `borderBottom` and similar don't exist.
- **One corner radius per view.** `roundedT` and the other side props use `maskedCorners`, so a view can't mix radii.
- **Four font weights.** They are regular, medium, semibold and bold; `'100'`–`'900'` map to the nearest one.
- **No italic, letterSpacing or underline.** NitroUI Text doesn't support them yet. `uppercase`, `lowercase` and `capitalize` transform the string.
- **Shadows.** They use NitroUI `boxShadow` and need Android API 31+.
- **Gradients.** They are native View backgrounds, so no extra library is needed.
- **Text children.** Only strings and numbers are allowed.

## Helpers

`resolveColor`, `resolveSpacing`, `resolveRadius`, `resolveLayout`, `resolveVisual`, `resolveText`, `splitProps`, `buildViewProps`, plus tokens (`colors`, `spacing`, `fontSizeScale`, `radiusScale`, `shadowScale`) and types (`ColorValue`, `SpacingValue`, `RadiusValue`, `ShadowValue`, ...). Use them to give your own components the same props:

```tsx
import { View } from 'nitro-ui-renderer';
import { splitProps, buildViewProps, type UtilityProps } from 'nui-propy-wind';

export function Card(props: UtilityProps & { children?: React.ReactNode }) {
  const { util, rest } = splitProps(props);
  return <View {...buildViewProps({ p: '4', rounded: 'xl', bg: 'white', ...util })}>{rest.children}</View>;
}
```

## Contributing

This package is young, and real-device feedback is the most valuable contribution right now.

1. **Report:** [open an issue](https://github.com/MujtabaBhatti09/nui-propy-wind/issues) with your NitroUI version, platform, a minimal snippet and what you expected.
2. **Fix:** fork the repo, then `bun install`, `bun run typecheck` and `bun run build`. Open a PR against `main` that describes what you tested and on which device.
3. **Verify:** if a component works on your device, a comment or screenshot in an issue helps too, because it tells others what's confirmed.

## License

MIT © Mujtaba Bhatti
