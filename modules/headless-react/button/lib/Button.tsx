import {createComponent} from '@workday/canvas-kit-headless-react/common';

/**
 * A `button` with `type="button"`, so it doesn't submit a form unless you pass `type="submit"`. It
 * renders no styles or classes. Style it, its icons and its focus indicator with your own CSS
 * through `className` and the state contract (`:hover`, `:focus-visible`, `:disabled`,
 * `aria-pressed`).
 *
 * If you put an icon inside, set `pointer-events: none` on its `svg`, so the button stays the click
 * target.
 */
export const Button = createComponent('button')({
  displayName: 'Button',
  Component: (elemProps: {}, ref, Element) => {
    return <Element ref={ref} type="button" {...elemProps} />;
  },
});
