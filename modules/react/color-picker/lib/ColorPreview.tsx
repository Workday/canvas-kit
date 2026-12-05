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
    // The preview is read-only, so it must not pick up the TextInput hover border. Hovering a `<label>`
    // linked via `for` also matches `:hover` on the input, so reset the hover border to the base color.
    // `&&` doubles the class so this rule outranks TextInput's identical `:is(:hover, .hover)` rule
    // regardless of stylesheet insertion order.
    '&&:is(:hover, .hover)': {
      borderColor: system.legacy.color.border.inverse.default,
    },
  },
});

export const ColorPreview = createComponent('input')({
  displayName: 'ColorPreview',
  Component: ({id, value, ...elemProps}: ColorPreviewProps, ref, Element) => (
    <ColorInput
      ref={ref}
      as={Element}
      id={id}
      value={value}
      readOnly={true}
      placeholder=""
      {...handleCsProp(elemProps, colorPreviewStencil())}
    />
  ),
});
