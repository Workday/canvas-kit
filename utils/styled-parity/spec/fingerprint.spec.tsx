import {render} from '@testing-library/react';
import * as React from 'react';

import {createStyles, getCache, handleCsProp, keyframes} from '@workday/canvas-kit-styling';

import {fingerprintCases} from '../fingerprint';

const redStyles = createStyles({color: 'red'});
const blueStyles = createStyles({color: 'blue'});

const Example = ({label = 'Label', cs = redStyles}: {label?: string; cs?: string}) => (
  <button data-state="idle" {...handleCsProp({}, cs)}>
    {label}
  </button>
);

const fingerprintOf = (element: React.ReactElement) =>
  fingerprintCases({example: () => void render(element)});

/** Keyframes with a `label` get a different generated name but have the same rules. */
const fadeKeyframes = ({label, to}: {label: string; to: number}) =>
  keyframes({label, from: {opacity: 0}, to: {opacity: to}});
const fade = (options: {label: string; to: number}) =>
  createStyles({animationName: fadeKeyframes(options)});
/** The `animation` shorthand, with the name among a duration and a timing function. */
const fadeShorthand = (options: {label: string; to: number}) =>
  createStyles({animation: `${fadeKeyframes(options)} 150ms ease-out`});

describe('styled parity fingerprint', () => {
  it('should be the same for an unchanged render', () => {
    expect(fingerprintOf(<Example />)).toBe(fingerprintOf(<Example />));
  });

  it('should include the CSS Emotion registered for each class', () => {
    expect(fingerprintOf(<Example />)).toContain('color:red');
  });

  it('should change when a DOM attribute changes', () => {
    const changed = <button data-state="idle" aria-label="Changed" />;
    expect(fingerprintOf(<Example />)).not.toBe(fingerprintOf(changed));
  });

  it('should change when text changes', () => {
    expect(fingerprintOf(<Example />)).not.toBe(fingerprintOf(<Example label="Changed" />));
  });

  it('should change when the CSS of a class changes', () => {
    expect(fingerprintOf(<Example />)).not.toBe(fingerprintOf(<Example cs={blueStyles} />));
  });

  it('should not depend on generated class names', () => {
    const renamed = createStyles({color: 'red'});
    expect(renamed).not.toBe(redStyles);
    expect(fingerprintOf(<Example />)).toBe(fingerprintOf(<Example cs={renamed} />));
  });

  it('should not depend on generated keyframe names', () => {
    const [first, second] = [fade({label: 'first', to: 1}), fade({label: 'second', to: 1})];

    expect(first).not.toBe(second);
    expect(fingerprintOf(<Example cs={first} />)).toBe(fingerprintOf(<Example cs={second} />));
  });

  it('should change when the rules of a keyframe change', () => {
    const [first, second] = [fade({label: 'first', to: 1}), fade({label: 'first', to: 0.5})];

    expect(fingerprintOf(<Example cs={first} />)).toContain('opacity:1');
    expect(fingerprintOf(<Example cs={first} />)).not.toBe(fingerprintOf(<Example cs={second} />));
  });

  it('should not depend on generated keyframe names in the `animation` shorthand', () => {
    const [first, second] = [
      fadeShorthand({label: 'first', to: 1}),
      fadeShorthand({label: 'second', to: 1}),
    ];

    expect(fingerprintOf(<Example cs={first} />)).toBe(fingerprintOf(<Example cs={second} />));
  });

  it('should change when the rules of a keyframe used by the `animation` shorthand change', () => {
    const [first, second] = [
      fadeShorthand({label: 'first', to: 1}),
      fadeShorthand({label: 'first', to: 0.5}),
    ];

    expect(fingerprintOf(<Example cs={first} />)).toContain('opacity:1');
    expect(fingerprintOf(<Example cs={first} />)).not.toBe(fingerprintOf(<Example cs={second} />));
  });

  it('should use the last keyframes rule with a name, as the browser does', () => {
    const name = fadeKeyframes({label: 'overridden', to: 1});
    const styles = createStyles({animationName: name});
    const original = fingerprintOf(<Example cs={styles} />);

    const overridden = fingerprintCases({
      example: () => {
        render(<Example cs={styles} />);
        getCache().sheet.insert(`@keyframes ${name}{to{opacity:0.5;}}`);
      },
    });

    expect(overridden).toContain('opacity:0.5');
    expect(overridden).not.toBe(original);
  });

  it('should not depend on the order of attributes', () => {
    expect(fingerprintOf(<button id="a" title="b" />)).toBe(
      fingerprintOf(<button title="b" id="a" />)
    );
  });

  describe('when a form control property changes without an attribute changing', () => {
    const checkbox = (properties: Partial<HTMLInputElement>) => (
      <input
        type="checkbox"
        ref={element => {
          if (element) {
            Object.assign(element, properties);
          }
        }}
      />
    );

    it('should change when `indeterminate` changes', () => {
      expect(fingerprintOf(checkbox({indeterminate: true}))).not.toBe(
        fingerprintOf(checkbox({indeterminate: false}))
      );
    });

    it('should change when `checked` changes', () => {
      expect(fingerprintOf(checkbox({checked: true}))).not.toBe(
        fingerprintOf(checkbox({checked: false}))
      );
    });

    it('should change when `value` changes', () => {
      expect(fingerprintOf(checkbox({value: 'a'}))).not.toBe(fingerprintOf(checkbox({value: 'b'})));
    });
  });
});
