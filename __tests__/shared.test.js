/**
 * SHARED TEST CASES — Assignment 01, Tasbieh Counter
 *
 * These are the tests you can see and run as often as you like. They check the
 * basic, happy-path behaviour described in the lab document. Your final mark also
 * includes hidden test cases that you cannot see, which check the edge cases the
 * document states in writing — so read the rules, not just these tests.
 */
import fs from 'fs';
import path from 'path';
import React from 'react';
import { StyleSheet } from 'react-native';
import { render, screen, fireEvent } from '@testing-library/react-native';


const press = async (testID) => fireEvent.press(screen.getByTestId(testID));
const text = (testID) => screen.getByTestId(testID).props.children;
const pressCount = async (n) => { for (let i = 0; i < n; i += 1) await press('count-button'); };
const styleOf = (testID) => StyleSheet.flatten(screen.getByTestId(testID).props.style) || {};
// The rendered children of a Text, as one string - this is what catches "7 / 33".
const exactText = (testID) => {
  const c = screen.getByTestId(testID).props.children;
  return Array.isArray(c) ? c.join('') : String(c);
};

/**
 * Finding the student's files.
 *
 * The grader has to be able to address each module, but WHERE a student put it
 * is not what this lab teaches. Each one is found by its **file name**, anywhere
 * under `src/`, so `src/{NAME}.js`, `src/screens/{NAME}.js` and
 * `src/components/{NAME}.js` all grade identically. Only the name is fixed.
 * Write `.js`: the lookup below still finds a `.jsx` file so it can tell you
 * what went wrong, but the marking environment does not COMPILE `.jsx`, so a
 * `.jsx` submission fails before a single test runs.
 *
 * Resolution is lazy on purpose: if it happened at import time a single misplaced
 * file would stop the suite loading and every case would report as failed, so a
 * tidiness slip would score the same as an empty submission. This way a missing
 * module fails only the cases that need it, and the file check below names it.
 */
const SRC = path.join(__dirname, '..', 'src');

const findFile = (base) => {
  const wanted = [`${base}.jsx`, `${base}.js`];
  const hits = [];
  const stack = [SRC];
  while (stack.length > 0) {
    const dir = stack.pop();
    let entries = [];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch (e) {
      continue;
    }
    entries.forEach((entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== 'node_modules') stack.push(full);
      } else if (wanted.includes(entry.name)) {
        hits.push(full);
      }
    });
  }
  if (hits.length === 0) {
    throw new Error(
      `could not find ${base}.jsx or ${base}.js anywhere under src/ — ` +
        'the file name is fixed even though the folder is not',
    );
  }
  // If a student kept a copy in two places, take the shallowest.
  hits.sort((a, b) => a.split(path.sep).length - b.split(path.sep).length);
  return hits[0];
};

const modules = {};
const load = (base) => {
  if (!(base in modules)) {
    // eslint-disable-next-line global-require, import/no-dynamic-require
    modules[base] = require(findFile(base));
  }
  return modules[base];
};

const component = (base) => {
  const mod = load(base);
  return mod.default || mod;
};
const sourceOf = (base) => fs.readFileSync(findFile(base), 'utf8');
/**
 * Reading what the tree cannot show.
 *
 * @testing-library/react-native 14 exposes HOST components only -- the whole
 * UNSAFE_* query family is gone (`screen.UNSAFE_getAllByProps is not a
 * function`), so a Pressable's ({ pressed }) style function and a
 * TouchableOpacity's activeOpacity cannot be reached from the tree at all, and
 * firing `pressIn` does not change the host style either. Anything the host DOES
 * carry -- the resolved style, accessibilityState -- is still read from the host.
 * The rest is read from the source, across every file under src/, so it does not
 * matter which component the student put it in.
 */
const allSource = () => {
  const out = [];
  const stack = [SRC];
  while (stack.length > 0) {
    const dir = stack.pop();
    let entries = [];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch (e) {
      continue;
    }
    entries.forEach((entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== 'node_modules') stack.push(full);
      } else if (/\.(js|jsx)$/.test(entry.name)) {
        out.push(fs.readFileSync(full, 'utf8'));
      }
    });
  }
  return out.join('\n');
};
// An arrow function that destructures `pressed` -- the ({ pressed }) contract,
// whether it is written inline on the Pressable or hoisted into a const above it.
const PRESSED_FN = /\(\s*\{\s*pressed[^}]*\}\s*\)\s*=>/;
/**
 * The ({ pressed }) contract.
 *
 * Neither half of the STRUCTURE is evidence of the student's own work:
 * src/components/Button.js already ships the style function, and the starter
 * screen already hands it a pressedStyle -- so a check for either passes on an
 * untouched project and awards a mark for code nobody wrote. What has to be
 * theirs is the pressed APPEARANCE the contract specifies, #0F6B4E at 0.7, and
 * the starter's placeholder is neither. The scan stays across all of src/ so a
 * student who factors the button into a component of their own still grades.
 */
const pressedContract = () => {
  const src = allSource();
  return (
    (PRESSED_FN.test(src) || /pressedStyle\s*=/.test(src)) &&
    /#0F6B4E/i.test(src) &&
    /opacity\s*:\s*0\.7/.test(src)
  );
};


// Resolved at render time, not at import time.
const TasbiehScreen = (props) => React.createElement(component('TasbiehScreen'), props);

const MODULES = ['TasbiehScreen'];

describe('Q0 the files', () => {
  test('every module the grader needs is somewhere under src/, by name', async () => {
    // The folder is yours; the file name is not. If this fails, the message
    // names the file the grader could not find.
    const missing = MODULES.filter((base) => {
      try {
        findFile(base);
        return false;
      } catch (e) {
        return true;
      }
    });
    expect(missing).toEqual([]);
  });
});

// Both suites open with this. The workspace pins @testing-library/react-native
// 14, whose `render` and `fireEvent` are ASYNC, and it restores that pin on every
// boot -- a lab cannot hold it at v13. Miss an `await` and every UI case below
// fails with "render function has not been called".
test('environment: the async testing-library renders this screen', async () => {
  const out = await render(<TasbiehScreen />);
  expect(out).toBeTruthy();
  expect(typeof out.toJSON).toBe('function');
});

describe('Q1 Required elements', () => {
  test('all eleven testIDs that must always be present are in the tree', async () => {
    await render(<TasbiehScreen />);
    [
      'tasbieh-screen', 'app-title', 'dhikr-phrase', 'counter-ring', 'count-value',
      'target-badge', 'target-badge-label', 'cycle-value', 'count-button', 'reset-button',
    ].forEach((id) => expect(screen.getByTestId(id)).toBeTruthy());
  });

  test('the title and the dhikr phrase read as the document specifies', async () => {
    await render(<TasbiehScreen />);
    expect(screen.getByTestId('app-title')).toHaveTextContent('Tasbieh Counter');
    expect(screen.getByTestId('dhikr-phrase')).toHaveTextContent('SubhanAllah');
  });

  test('target-badge-label renders exactly 33', async () => {
    await render(<TasbiehScreen />);
    expect(screen.getByTestId('target-badge-label')).toHaveTextContent('33');
  });
});

describe('Q2 Counting', () => {
  test('count and cycles both start at 0', async () => {
    await render(<TasbiehScreen />);
    expect(screen.getByTestId('count-value')).toHaveTextContent('0');
    expect(screen.getByTestId('cycle-value')).toHaveTextContent('0');
  });

  test('each press advances the count by exactly one', async () => {
    await render(<TasbiehScreen />);
    await pressCount(3);
    expect(screen.getByTestId('count-value')).toHaveTextContent('3');
  });

  test('the count reaches 33 after thirty-three presses', async () => {
    await render(<TasbiehScreen />);
    await pressCount(33);
    expect(screen.getByTestId('count-value')).toHaveTextContent('33');
  });

  test('reset returns the count to 0', async () => {
    await render(<TasbiehScreen />);
    await pressCount(5);
    await press('reset-button');
    expect(screen.getByTestId('count-value')).toHaveTextContent('0');
  });
});

describe('Q3 Completion', () => {
  test('the banner is absent before the count reaches 33', async () => {
    await render(<TasbiehScreen />);
    await pressCount(10);
    expect(screen.queryByTestId('completion-banner')).toBeNull();
  });

  test('the banner appears at exactly 33', async () => {
    await render(<TasbiehScreen />);
    await pressCount(33);
    expect(screen.getByTestId('completion-banner')).toBeTruthy();
  });
});

describe('Q4 Cycles', () => {
  test('completing a round rolls over and increments completed cycles', async () => {
    await render(<TasbiehScreen />);
    await pressCount(34);
    expect(screen.getByTestId('cycle-value')).toHaveTextContent('1');
  });

  test('reset clears completed cycles as well', async () => {
    await render(<TasbiehScreen />);
    await pressCount(34);
    await press('reset-button');
    expect(screen.getByTestId('cycle-value')).toHaveTextContent('0');
  });
});

describe('Q5 The counting rules the document states', () => {
  test('the count never displays a value above 33', async () => {
    await render(<TasbiehScreen />);
    await pressCount(40);
    expect(Number(exactText('count-value'))).toBeLessThanOrEqual(33);
  });

  test('pressing at 33 gives 1, not 0 - 1 is the first bead of the next round', async () => {
    await render(<TasbiehScreen />);
    await pressCount(34);
    expect(exactText('count-value')).toBe('1');
  });

  test('reaching 33 alone does not increase completed cycles', async () => {
    await render(<TasbiehScreen />);
    await pressCount(33);
    expect(exactText('cycle-value')).toBe('0');
  });

  test('count-value is a bare number - not "7 / 33" and not "07"', async () => {
    await render(<TasbiehScreen />);
    await pressCount(7);
    expect(exactText('count-value')).toBe('7');
  });
});

describe('Q6 The controls', () => {
  test('the count button gives ({ pressed }) feedback at the specified values', async () => {
    await render(<TasbiehScreen />);
    expect(screen.getByTestId('count-button')).toBeTruthy();
    expect(pressedContract()).toBe(true);
  });

  test('the reset control is a TouchableOpacity with activeOpacity 0.6', async () => {
    await render(<TasbiehScreen />);
    expect(screen.getByTestId('reset-button')).toBeTruthy();
    expect(allSource()).toMatch(/activeOpacity\s*[=:]\s*\{?\s*0\.6/);
  });
});

describe('Q7 The styling contract', () => {
  test('the screen carries the background colour the palette specifies', async () => {
    await render(<TasbiehScreen />);
    expect(styleOf('tasbieh-screen').backgroundColor).toBe('#0B3D2E');
  });

  test('the screen is padded 48 from the top and centres its children', async () => {
    await render(<TasbiehScreen />);
    const s = styleOf('tasbieh-screen');
    expect(s.paddingTop).toBe(48);
    expect(s.alignItems).toBe('center');
  });

  test('the ring is a circle - borderRadius is half its width and height', async () => {
    await render(<TasbiehScreen />);
    const s = styleOf('counter-ring');
    expect(s.width).toBe(220);
    expect(s.height).toBe(220);
    expect(s.borderRadius).toBe(110);
  });

  test('the ring is filled and bordered as the contract states', async () => {
    await render(<TasbiehScreen />);
    const s = styleOf('counter-ring');
    expect(s.backgroundColor).toBe('#0F4A38');
    expect(s.borderWidth).toBe(6);
  });

  test('the ring is dropped 40 below the phrase and centres the count', async () => {
    await render(<TasbiehScreen />);
    const s = styleOf('counter-ring');
    expect(s.marginTop).toBe(40);
    expect(s.alignItems).toBe('center');
    expect(s.justifyContent).toBe('center');
  });

  test('the ring border is the surface colour below 33 and gold at 33', async () => {
    await render(<TasbiehScreen />);
    expect(styleOf('counter-ring').borderColor).toBe('#F5F1E6');
    await pressCount(33);
    expect(styleOf('counter-ring').borderColor).toBe('#C9A227');
  });

  test('the badge is a circle, positioned absolutely over the ring', async () => {
    await render(<TasbiehScreen />);
    const s = styleOf('target-badge');
    expect(s.position).toBe('absolute');
    expect(s.width).toBe(56);
    expect(s.height).toBe(56);
    expect(s.borderRadius).toBe(28);
    expect(s.backgroundColor).toBe('#C9A227');
    expect(s.borderWidth).toBe(3);
    expect(s.borderColor).toBe('#0B3D2E');
  });

  test('the badge stacks above the ring on Android as well - zIndex with elevation', async () => {
    await render(<TasbiehScreen />);
    const s = styleOf('target-badge');
    expect(s.zIndex).toBe(20);
    expect(s.elevation).toBe(6);
  });

  test('the title and the phrase use the sizes, weights and colours specified', async () => {
    await render(<TasbiehScreen />);
    const title = styleOf('app-title');
    expect(title.fontSize).toBe(28);
    expect(title.fontWeight).toBe('700');
    expect(title.color).toBe('#F5F1E6');
    const phrase = styleOf('dhikr-phrase');
    expect(phrase.fontSize).toBe(20);
    expect(phrase.fontWeight).toBe('500');
    expect(phrase.color).toBe('#C9A227');
  });

  test('the count reads at size 72 in the surface colour', async () => {
    await render(<TasbiehScreen />);
    const s = styleOf('count-value');
    expect(s.fontSize).toBe(72);
    expect(s.fontWeight).toBe('800');
    expect(s.color).toBe('#F5F1E6');
  });

  test('the banner spans the top of the screen without moving anything', async () => {
    await render(<TasbiehScreen />);
    await pressCount(33);
    const s = styleOf('completion-banner');
    expect(s.position).toBe('absolute');
    expect(s.top).toBe(0);
    expect(s.left).toBe(0);
    expect(s.right).toBe(0);
    expect(s.backgroundColor).toBe('#C9A227');
    expect(s.paddingVertical).toBe(14);
  });

  test('the badge label and the cycle readout are set as specified', async () => {
    await render(<TasbiehScreen />);
    const badge = styleOf('target-badge-label');
    expect(badge.fontSize).toBe(18);
    expect(badge.fontWeight).toBe('700');
    expect(badge.color).toBe('#0B3D2E');
    const cycles = styleOf('cycle-value');
    expect(cycles.fontSize).toBe(18);
    expect(cycles.fontWeight).toBe('600');
    expect(cycles.color).toBe('#F5F1E6');
  });

  test('the count button is 240 by 72 with a 36 radius and a 2pt border', async () => {
    await render(<TasbiehScreen />);
    const s = styleOf('count-button');
    expect(s.width).toBe(240);
    expect(s.height).toBe(72);
    expect(s.borderRadius).toBe(36);
    expect(s.borderWidth).toBe(2);
    expect(s.marginTop).toBe(40);
  });

  test('the reset control is padded and outlined rather than filled', async () => {
    await render(<TasbiehScreen />);
    const s = styleOf('reset-button');
    expect(s.paddingVertical).toBe(12);
    expect(s.paddingHorizontal).toBe(28);
    expect(s.borderRadius).toBe(8);
    expect(s.borderWidth).toBe(1);
    expect(s.borderColor).toBe('#F5F1E6');
    expect(s.backgroundColor).toBe('transparent');
    expect(s.marginTop).toBe(16);
  });
});
