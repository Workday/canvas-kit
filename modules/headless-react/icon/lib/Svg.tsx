import React from 'react';

import {createComponent} from '@workday/canvas-kit-headless-react/common';
import type {CanvasIconTypes} from '@workday/canvas-system-icons-web';

/**
 * The parts of a Canvas icon object that `Svg` renders. Icons from
 * `@workday/canvas-system-icons-web` and the other Canvas icon packages all match it.
 */
export interface SvgIcon {
  type: `${CanvasIconTypes}`;
  svg: string;
}

export interface SvgProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * The icon to render. Its `svg` string is inserted as HTML and isn't sanitized. Only pass icons
   * from a trusted source, such as `@workday/canvas-system-icons-web`. Never pass user content.
   */
  src: SvgIcon;
  /**
   * The icon type `src` must have. If the types don't match, `Svg` logs an error and renders
   * nothing.
   */
  type: `${CanvasIconTypes}`;
}

/**
 * Renders a Canvas icon's SVG markup inside a `span`. The SVG string carries the icon's semantics:
 * `class="wd-icon wd-icon-…" role="presentation" focusable="false"`. Style the icon through the
 * `wd-icon*` classes.
 */
export const Svg = createComponent('span')({
  displayName: 'Svg',
  Component: ({src, type, ...elemProps}: SvgProps, ref, Element) => {
    if (src?.type !== type) {
      console.error(`Icon type "${src?.type}" does not match expected type "${type}"`);
      return null;
    }

    return <Element ref={ref} dangerouslySetInnerHTML={{__html: src.svg}} {...elemProps} />;
  },
});
