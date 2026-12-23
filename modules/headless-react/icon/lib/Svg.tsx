import React from 'react';

import {createComponent} from '@workday/canvas-kit-headless-react/common';
import type {CanvasIconTypes} from '@workday/canvas-system-icons-web';

import {parseSvg} from './parseSvg';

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
   * references outside the SVG are left out, with a warning in development. Basic mistakes, such
   * as a tag that is never closed, are repaired, also with a warning.
   */
  src: SvgIcon;
  /**
   * The icon type `src` must have. If the types don't match, `Svg` logs an error and renders
   * nothing.
   */
  type: `${CanvasIconTypes}`;
}

const cache = new WeakMap<SvgIcon, {svg: string; nodes: React.ReactNode[]}>();
const warnings = new Set<string>();

function warnOnce(warning: string) {
  if (!warnings.has(warning)) {
    warnings.add(warning);
    console.warn(warning);
  }
}

function getNodes(src: SvgIcon) {
  let entry = cache.get(src);
  if (!entry || entry.svg !== src.svg) {
    const {nodes, removed, repaired} = parseSvg(src.svg ?? '');
    entry = {svg: src.svg, nodes};
    cache.set(src, entry);

    if (process.env.NODE_ENV !== 'production') {
      if (removed.length) {
        warnOnce(`Svg left out markup that isn't allowed in an icon: ${removed.join(', ')}`);
      }
      if (repaired.length) {
        warnOnce(`Svg repaired malformed markup: ${repaired.join(', ')}`);
      }
    }
  }
  return entry.nodes;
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

    return (
      // `children` comes last so it can't replace the icon
      <Element ref={ref} {...elemProps} children={getNodes(src)} />
    );
  },
});
