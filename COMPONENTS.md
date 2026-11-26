# The four components, and every prop and style you need

Everything in this lab is built from four React Native elements. This page is
the reference: what each one is, which props it takes, and how styling works.
The values in the examples are **not** the lab's — the lab document gives you
those. These are here to show the shape.

---

## `View` — a box

The container. It draws nothing on its own and holds no text. Everything you
see on a screen is a `View` with a style, or a `Text` inside one.

```jsx
<View testID="card" style={{padding: 16, backgroundColor: '#EEF2FF'}}>
  ...children...
</View>
```

| Prop | Type | What it does |
|---|---|---|
| `style` | object or array | Every visual property — see the style tables below |
| `testID` | string | The name a test uses to find this element |
| `children` | elements | What sits inside it |

A `View` **cannot** hold a bare string. `<View>Hello</View>` is an error; it
must be `<View><Text>Hello</Text></View>`.

In this project `Box.js` wraps `View` and forwards everything, so `<Box>` and
`<View>` behave identically.

---

## `Text` — words on screen

Every character you display lives inside one.

```jsx
<Text testID="title" style={{fontSize: 24, fontWeight: '700', color: '#111'}}>
  Hello
</Text>
```

| Prop | Type | What it does |
|---|---|---|
| `style` | object or array | Font size, weight, colour, alignment |
| `testID` | string | The name a test uses to find it |
| `numberOfLines` | number | Truncate after this many lines |

`Label.js` wraps `Text` the same way `Box` wraps `View`.

---

## `Pressable` — a touch target you style yourself

The modern way to make something tappable. Its distinguishing feature is that
**`style` may be a function** which receives the press state:

```jsx
<Pressable
  testID="save-button"
  onPress={() => save()}
  style={({pressed}) => [
    {padding: 12, backgroundColor: '#2563EB', borderRadius: 8},
    pressed && {opacity: 0.6},
  ]}>
  <Text style={{color: 'white'}}>Save</Text>
</Pressable>
```

| Prop | Type | What it does |
|---|---|---|
| `onPress` | function | Called once when the press is released |
| `style` | object **or function** | The function form receives `{pressed}` |
| `testID` | string | The name a test uses to find it |
| `disabled` | boolean | Ignores presses when true |

A plain style object gives you no press feedback at all — the button looks
identical held or not. Only the function form can react to the press.

`Button.js` wraps this and already passes the function, so you supply `style`
and `pressedStyle` as ordinary objects.

---

## `TouchableOpacity` — a touch target that fades itself

The older control. Its feedback is **not** a style: it fades while held, and
how far it fades is a prop.

```jsx
<TouchableOpacity testID="reset" onPress={() => reset()} activeOpacity={0.6}>
  <Text>Reset</Text>
</TouchableOpacity>
```

| Prop | Type | What it does |
|---|---|---|
| `onPress` | function | Called once when the press is released |
| `activeOpacity` | number `0`–`1` | How faded it goes while held; `1` = no change |
| `style` | object or array | A plain object; the fade is not part of it |
| `testID` | string | The name a test uses to find it |

`TouchButton.js` wraps this one.

---

## `onPress`

Pass the **function itself**, not the result of calling it:

```jsx
onPress={handlePress}          // correct - a reference
onPress={() => setCount(c => c + 1)}   // correct - an arrow wrapping the work
onPress={handlePress()}        // WRONG - runs immediately on render
```

The third line calls `handlePress` while the screen is drawing and hands its
return value to `onPress`. Symptoms are strange: the action fires once when the
screen appears, then never again when you tap.

When the new value depends on the old one, use the **functional form** so the
setter is handed the latest value:

```jsx
setCount(c => c + 1);    // correct
setCount(count + 1);     // drops presses when they come quickly
```

---

## `testID`

A name attached to an element so a test can find it. It changes nothing you can
see; it exists purely so marking can be automated.

```jsx
<Text testID="count-value" style={{fontSize: 64}}>{count}</Text>
```

Four rules that cost marks:

- **It is `testID`.** Not `testId`, not `data-testid` — that last one is a web
  attribute and does nothing in React Native.
- **Names are exact.** `Count-Button` is not `count-button`.
- **Put it on the element it names**, never on a wrapper around it. A `testID`
  on a surrounding `View` still passes a presence check but returns that whole
  `View`'s contents, so the text check then fails on code that looks right.
- The grader cannot see your app. Correct code with a missing `testID` is
  indistinguishable from code you never wrote.

---

## Inline styling

A style is an ordinary JavaScript object, so in JSX it appears inside **two**
braces — the outer pair opens an expression, the inner pair is the object:

```jsx
style={{margin: 8, backgroundColor: '#FFF'}}
```

Four things differ from CSS:

- **Property names are camelCase.** `backgroundColor`, not `background-color`.
- **Numbers carry no units.** `padding: 12` means 12 density-independent
  pixels. There is no `'12px'`.
- **Colours are strings.** `'#0B3D2E'` or `'red'`, always quoted.
- **Font weights are strings.** `fontWeight: '700'`, never `fontWeight: 700`.

**Combining styles.** Pass an array; later entries win over earlier ones:

```jsx
style={[{padding: 8, borderColor: '#CCC'}, isActive && {borderColor: 'gold'}]}
```

When `isActive` is false the expression is `false`, and a `false` entry is
skipped. That is how a style is applied conditionally — there is no `if` inside
JSX attributes.

**A style that depends on state** is computed while rendering, like any other
value:

```jsx
<View style={{borderWidth: 6, borderColor: count === 33 ? '#C9A227' : '#F5F1E6'}} />
```

---

## The style properties this lab needs

### Colour and shape

| Property | Example | What it does |
|---|---|---|
| `backgroundColor` | `'#0F4A38'` | Fills the element |
| `borderWidth` | `6` | Thickness of the border; **no border is drawn without it** |
| `borderColor` | `'#F5F1E6'` | Colour of that border |
| `borderRadius` | `110` | Rounds the corners |
| `opacity` | `0.7` | `0` invisible, `1` solid |

**Making a circle.** `borderRadius` must be exactly **half** the width and
height. A 220×220 box needs `borderRadius: 110`. Anything less is a rounded
square, and it is visibly wrong:

```jsx
<View style={{width: 220, height: 220, borderRadius: 110}} />
```

### Size and spacing

| Property | Example | What it does |
|---|---|---|
| `width`, `height` | `220` | Exact size |
| `padding` | `16` | Space **inside**, between border and content |
| `paddingVertical` / `paddingHorizontal` | `12` / `28` | Top+bottom / left+right |
| `margin` | `8` | Space **outside**, pushing neighbours away |
| `marginTop` | `40` | One side only |
| `flex` | `1` | Grow to fill the space available |

Padding is inside the border, margin is outside it. A button gets its size from
padding; the gap to the next element comes from margin.

### Layout

| Property | Values | What it does |
|---|---|---|
| `flexDirection` | `'column'` (default) `'row'` | Which way children stack |
| `alignItems` | `'center'`, `'flex-start'`, `'flex-end'` | Across the direction |
| `justifyContent` | `'center'`, `'space-between'` | Along the direction |

React Native stacks children **vertically** by default — the opposite of the
web. Centring something horizontally on a screen is `alignItems: 'center'`.

### Placing one thing over another

| Property | Example | What it does |
|---|---|---|
| `position` | `'absolute'` | Take it out of the flow; place it against its parent |
| `top`, `right`, `bottom`, `left` | `-14` | Offset from that edge; negatives overhang |
| `zIndex` | `20` | Higher numbers draw on top |
| `elevation` | `6` | **Android only** — needed as well as `zIndex` |

An absolutely positioned element is placed against its **nearest parent**, so
a badge that sits on a ring must be a child of the ring, not of the screen.

On Android, `zIndex` alone is often not enough: pair it with `elevation` or the
element will sit underneath its neighbour on a device even though it looks
right elsewhere. Order matters too — an element declared later in the JSX paints
over its earlier siblings, so an overlay belongs last.

### Text

| Property | Example | What it does |
|---|---|---|
| `fontSize` | `28` | Size |
| `fontWeight` | `'700'` | Weight, **as a string** |
| `color` | `'#F5F1E6'` | Text colour — `color`, not `textColor` |
| `textAlign` | `'center'` | Alignment within its own width |
| `fontFamily` | `Platform.select({ios: 'Georgia', android: 'serif'})` | Typeface per platform |

`color` styles text. `backgroundColor` fills a box. Mixing them up is the most
common styling slip in this lab.
