import React from 'react';

import {createComponent} from '@workday/canvas-kit-headless-react/common';
import type {CanvasIconTypes} from '@workday/canvas-system-icons-web';

import {ParsedSvg, parseSvg} from './parseSvg';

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
   * The icon to render, such as one from `@workday/canvas-system-icons-web`. Its `svg` string is
   * turned into React elements. Scripts, event handlers, `<style>` elements, animations, links and
   * references outside the SVG are left out, with a warning in development. If the markup is
   * malformed, such as a tag that is never closed, `Svg` logs an error and renders nothing.
   */
  src: SvgIcon;
  /**
   * The icon type `src` must have. If the types don't match, `Svg` logs an error and renders
   * nothing.
   */
  type: `${CanvasIconTypes}`;
}

const cache = new WeakMap<SvgIcon, ParsedSvg & {svg: string}>();
const warnings = new Set<string>();

function getParsedSvg(src: SvgIcon) {
  let entry = cache.get(src);
  if (!entry || entry.svg !== src.svg) {
    entry = {svg: src.svg, ...parseSvg(src.svg ?? '')};
    const {removed} = entry;
    cache.set(src, entry);

    if (removed.length && process.env.NODE_ENV !== 'production') {
      const warning = `Svg left out markup that isn't allowed in an icon: ${removed.join(', ')}`;
      if (!warnings.has(warning)) {
        warnings.add(warning);
        console.warn(warning);
      }
    }
  }
  return entry;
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

    const {nodes, error} = getParsedSvg(src);
    if (error) {
      console.error(`Svg couldn't render malformed markup: ${error}`);
      return null;
    }

    return (
      // `children` comes last so it can't replace the icon
      <Element ref={ref} {...elemProps} children={nodes} />
    );
  },
});
