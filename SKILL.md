---
name: nui-propy-wind
description: Build NitroUI (nitro-ui-renderer) screens with Tailwind-style utility props. Use when a project depends on nui-propy-wind, or when writing NitroUI layouts with Box/Row/Col/Text/Pressable/ScrollBox/SafeBox/Img/GradientBox/GradientButton.
---

# nui-propy-wind: agent guide

Utility-prop components for **NitroUI** (not React Native). Import everything from `nui-propy-wind`.

## Rules that prevent bugs

1. **A string token is not the same as a number.** `p="4"` is 16 px (token × 4); `p={4}` is 4 px. Use string tokens for spacing by default.
2. **Text children must be strings or numbers.** Never nest `<Text>` or views inside `<Text>`. Use `<Row>` with several `<Text>`.
3. **There is no `onPress` on Box.** Use `<Pressable onPress>` or `gestureRecognizers={useTap(fn)}`.
4. **No zIndex, no display, no per-side borders, no italic, letterSpacing or underline.** Don't emit these props.
5. **Colours** are `'palette.shade'` (`slate`, `gray`, `zinc`, `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `emerald`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `fuchsia`, `pink`, `rose` × 50–950), `white`, `black`, `transparent`, any CSS string, or 0xRRGGBBAA.
6. **`fontWeight` has only four values:** regular, medium, semibold and bold. Prefer the `bold` / `semibold` / `medium` flags.
7. **Scrolling:** use `<ScrollBox contentProps={{ p: '4', gap: '3' }}>`. Don't put padding on the ScrollBox itself when you mean padding of the content.
8. **Lists:** for long lists use NitroUI `List` + `ListDataSource`, not ScrollBox.
9. **No Modal or WebView exist in NitroUI.** For overlays, use an `absolute inset="0"` Box rendered last.

## Token cheat-sheet

- Spacing: `0 0.5 1 1.5 2 2.5 3 3.5 4 5 6 7 8 9 10 11 12 14 16 20 24 28 32 36 40 44 48 52 56 60 64` (× 4 px)
- Radius: `none sm base md lg xl 2xl 3xl full` or `1`–`6`
- fontSize: `xs sm base md lg xl 2xl … 7xl` (each sets lineHeight too)
- Shadow: `none sm md lg xl 2xl`

## Patterns

```tsx
import { SafeBox, ScrollBox, Row, Col, Text, Pressable, Img, GradientButton, Box } from 'nui-propy-wind';

<SafeBox bg="white">
  <ScrollBox contentProps={{ p: '4', gap: '4' }}>
    <Row itemsCenter justifyBetween>
      <Text fontSize="2xl" bold>Title</Text>
      <Pressable onPress={close} p="2" rounded="full" bg="slate.100"><Text>✕</Text></Pressable>
    </Row>
    <Col p="4" bg="slate.50" rounded="xl" border={1} gap="2">
      <Text color="slate.600">Body</Text>
    </Col>
    <GradientButton title="Continue" colors={['sky.500', 'indigo.500']} onPress={next} />
  </ScrollBox>
</SafeBox>

// Overlay (there is no Modal)
{open && <Box absolute inset="0" bg="#00000080" justifyCenter itemsCenter>...</Box>}
```

**Escape hatch:** the raw NitroUI `layout={{...}}` and `style={{...}}` props are still accepted and override utilities.

**Custom components:** `splitProps(props)` gives `{ util, rest }`; `buildViewProps(util)` gives `{ layout, style }` for any NitroUI view.

## Related packages

- `nui-propy-motion`: animations
- `nui-propy-components`: ready-made UI
- `nui-propy-icons`: icons

Official NitroUI docs (check here for any API not covered above): https://nitro-ui.com/docs
