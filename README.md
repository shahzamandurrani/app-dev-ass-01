# Assignment 01 starter — Tasbieh Counter

A complete, runnable React Native project. Open it in the course portal and
press **Run**: it builds and boots straight away and shows a button with a
number above it. Press it and the number goes up. That working example is
where you start.

**`COMPONENTS.md` is the reference for this lab** — what `View`, `Text`,
`Pressable` and `TouchableOpacity` are, every prop each one takes, how
`onPress` and `testID` work, and what each style property does, from
`backgroundColor` to `borderRadius` to `zIndex`. Read it before you start.

## What you are given

```
src/
├── App.js                  the entry component; renders TasbiehScreen
├── TasbiehScreen.js        YOUR WORK GOES HERE
└── components/
    ├── Box.js              a View
    ├── Label.js            a Text
    ├── Button.js           a Pressable with a label
    └── TouchButton.js      a TouchableOpacity with a label
COMPONENTS.md               what every prop and style property does
__tests__/
└── shared.test.js          the tests you can see and run as often as you like
```

Those four are the only components the finished screen needs — they are the
four React Native elements this lab is built from, wrapped so that **none of
them carries any styling of its own**. They give you structure and behaviour;
you give them every colour, size and border, as an inline object passed down
through a `style` prop. The lab document lists every value exactly.

They are deliberately generic. There is no `Ring` and no `Badge` component: a
ring is a `Box` you make circular, a badge is a `Box` you position over it, and
working that out is part of the lab.

## Where you start

`src/TasbiehScreen.js` is a working press counter: a `Label` showing the count
above a `Button`, with the handler already written in the functional form the
lab document asks for.

```js
const [count, setCount] = useState(0);
const onPress = () => setCount(c => c + 1);
```

Everything else in the lab document — the title, the dhikr phrase, the counter
ring, the target badge, the completed-cycles readout, the reset control and the
completion banner — you add yourself.

Run the tests before you change anything:

```
npm test
```

You should see **6 passed, 27 failed**. That is the shape of the work: each
test names one thing the document asks for, and you make them go green one at a
time. Read the failure messages — they tell you which `testID` is missing.

The six that already pass are the ones the starter screen satisfies on its own.
The other twenty-seven are yours.

## Two rules that cost marks

- **Write `.js`, never `.jsx`.** The marking environment does not compile
  `.jsx`, so a perfect screen in a `.jsx` file fails before any test runs.
- **Keep each `testID` on the element it names**, not on a wrapper around it.
  The grader cannot see your app; a `testID` is the only way it knows which
  element is which. All four components forward `testID` for you.

Your final mark also includes hidden tests you cannot see, which check the edge
cases the lab document states in writing. Read the document, not just the tests.
