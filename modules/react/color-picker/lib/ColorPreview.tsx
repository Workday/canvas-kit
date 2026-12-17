import {createComponent} from '@workday/canvas-kit-react/common';
import {TextInputProps} from '@workday/canvas-kit-react/text-input';
import {createStencil, handleCsProp} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

import {ColorInput} from './ColorInput';

export interface ColorPreviewProps extends TextInputProps {
  /**
   * The value of the ColorPreview.
   */
  value: string;
  /**
   * The HTML `id` of the underlying text input element.
   */
  id?: string;
}

export const colorPreviewStencil = createStencil({
  base: {
    backgroundColor: system.legacy.color.surface.default,
    borderColor: system.legacy.color.border.inverse.default,
    pointerEvents: 'none',
  },
  modifiers: {
    error: {
      // The preview is read-only, so it must not pick up the TextInput hover border. Hovering a `<label>`
      // linked via `for` also matches `:hover` on the input, so reset the hover border to the base color.
      // Keep the input's focus border when hovering its linked label. This reset outranks TextInput's
      // error hover border, so it only applies when no error state is set.
      none: {
        '&&:is(:hover, .hover):not(:focus-visible):not(.focus)': {
          borderColor: system.legacy.color.border.inverse.default,
        },
      },
      error: {},
      caution: {},
    },
  },
  defaultModifiers: {
    error: 'none',
  },
});

export const ColorPreview = createComponent('input')({
  displayName: 'ColorPreview',
  Component: ({id, value, error, ...elemProps}: ColorPreviewProps, ref, Element) => (
    <ColorInput
      ref={ref}
      as={Element}
      id={id}
      value={value}
      error={error}
      readOnly={true}
      placeholder=""
      {...handleCsProp(elemProps, colorPreviewStencil({error}))}
    />
  ),
});
