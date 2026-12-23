import React from 'react';

/**
 * Turns an SVG string into React elements. Only the elements, attributes and CSS properties listed
 * here are created. Everything else is left out, so no part of the string is ever parsed as HTML.
 * Basic mistakes, such as a tag that is never closed, are repaired the way a browser would.
 */

const ELEMENTS = byLowerCase(
  `svg g path circle ellipse rect line polyline polygon defs title desc linearGradient
  radialGradient stop clipPath mask pattern marker symbol use text tspan textPath filter feBlend
  feColorMatrix feComponentTransfer feComposite feConvolveMatrix feDiffuseLighting
  feDisplacementMap feDistantLight feDropShadow feFlood feFuncA feFuncB feFuncG feFuncR
  feGaussianBlur feMerge feMergeNode feMorphology feOffset fePointLight feSpecularLighting
  feSpotLight feTile feTurbulence`
);

// Attributes the browser reads as CSS. They're also the properties a `style` attribute may set.
const PRESENTATION_ATTRIBUTES = `alignment-baseline baseline-shift clip clip-path clip-rule color
  color-interpolation color-interpolation-filters display dominant-baseline enable-background fill
  fill-opacity fill-rule filter flood-color flood-opacity font-family font-size font-stretch
  font-style font-variant font-weight image-rendering letter-spacing lighting-color marker-end
  marker-mid marker-start mask opacity overflow paint-order pointer-events shape-rendering
  stop-color stop-opacity stroke stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin
  stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering
  transform-origin vector-effect visibility word-spacing writing-mode direction unicode-bidi
  mask-type font-size-adjust kerning glyph-orientation-vertical`;

const ATTRIBUTES = byLowerCase(
  `${PRESENTATION_ATTRIBUTES} id class role focusable tabindex lang xmlns xmlns:xlink xml:lang
  xml:space style version baseProfile href xlink:href
  x y x1 y1 x2 y2 cx cy r rx ry d points width height viewBox preserveAspectRatio transform
  gradientUnits gradientTransform spreadMethod offset fx fy fr patternUnits patternContentUnits
  patternTransform clipPathUnits maskUnits maskContentUnits markerUnits markerWidth markerHeight
  refX refY orient dx dy rotate textLength lengthAdjust startOffset method spacing filterUnits
  primitiveUnits in in2 result stdDeviation mode type values operator k1 k2 k3 k4 scale
  xChannelSelector yChannelSelector radius baseFrequency numOctaves seed stitchTiles surfaceScale
  diffuseConstant specularConstant specularExponent azimuth elevation limitingConeAngle pointsAtX
  pointsAtY pointsAtZ z order kernelMatrix divisor bias targetX targetY edgeMode preserveAlpha
  kernelUnitLength tableValues slope intercept amplitude exponent`
);

const CSS_ATTRIBUTES = new Set(words(PRESENTATION_ATTRIBUTES));

const STYLE_PROPERTIES = new Set(
  words(
    `${PRESENTATION_ATTRIBUTES} transform mix-blend-mode isolation width height max-width max-height`
  )
);

// Attribute names React expects under another prop name. Other hyphenated names become camelCase,
// except the ones React doesn't know and passes through as written.
const PROP_NAMES = new Map([
  ['class', 'className'],
  ['tabindex', 'tabIndex'],
  ['xlink:href', 'xlinkHref'],
  ['xml:lang', 'xmlLang'],
  ['xml:space', 'xmlSpace'],
  ['xmlns:xlink', 'xmlnsXlink'],
  ['mask-type', 'mask-type'],
  ['transform-origin', 'transform-origin'],
]);

// HTML elements that never have a closing tag, so leaving one out mustn't leave out what follows.
const VOID_ELEMENTS = new Set(
  words('area base br col embed hr img input link meta source track wbr')
);

const MAX_DEPTH = 256;

interface Frame {
  tag: string;
  /** `null` when the element and everything inside it is left out. */
  name: string | null;
  props: Record<string, unknown>;
  children: React.ReactNode[];
}

export interface ParsedSvg {
  nodes: React.ReactNode[];
  /** What the string contained that isn't allowed, such as `<script>` or `onload`. */
  removed: string[];
  /** The mistakes in the markup that were repaired, such as `<path> is never closed`. */
  repaired: string[];
}

export function parseSvg(source: string): ParsedSvg {
  const svg = source.replace(/\r\n?/g, '\n');
  const removed = new Set<string>();
  const repaired = new Set<string>();
  const root: Frame = {tag: '', name: '', props: {}, children: []};
  const stack = [root];
  // Comments, CDATA, declarations, closing tags, then the start of an opening tag
  const markup =
    /<!--(?:>|->|[\s\S]*?--!?>)|<!\[CDATA\[([\s\S]*?)\]\]>|<!(?!--|\[CDATA\[)[^>]*>|<\?[^>]*>|<\/([a-z][^\s/>]*)[^>]*>|<\/(?![a-z])[^>]*>|<([a-z][^\s/>]*)/iy;
  const attribute =
    /[\s/]*(?:(>)|([^\s/>][^\s/>=]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]*)))?)/y;

  const addText = (text: string) => {
    const parent = stack[stack.length - 1];
    if (!text || parent.name === null) {
      return;
    }
    const last = parent.children.length - 1;
    if (typeof parent.children[last] === 'string') {
      parent.children[last] += text;
    } else {
      parent.children.push(text);
    }
  };

  const close = () => {
    const {name, props, children} = stack.pop()!;
    if (name === null) {
      return;
    }
    const siblings = stack[stack.length - 1].children;
    const content =
      name === 'title' || name === 'desc'
        ? [children.filter(child => typeof child === 'string').join('')].filter(Boolean)
        : children;
    siblings.push(React.createElement(name, {...props, key: siblings.length}, ...content));
  };

  const closeUnclosed = () => {
    repaired.add(`<${stack[stack.length - 1].tag}> is never closed`);
    close();
  };

  let index = 0;
  while (index < svg.length) {
    const start = svg.indexOf('<', index);
    if (start === -1) {
      addText(decodeEntities(svg.slice(index)));
      break;
    }
    addText(decodeEntities(svg.slice(index, start)));

    markup.lastIndex = start;
    const match = markup.exec(svg);
    if (!match) {
      // A browser drops an unfinished tag or comment along with everything after it
      if (/^<[a-z!?/]/i.test(svg.slice(start, start + 2))) {
        repaired.add('unfinished tag or comment');
        break;
      }
      addText('<');
      index = start + 1;
      continue;
    }
    index = markup.lastIndex;
    const [, cdata, closingTag, openingTag] = match;

    if (cdata !== undefined) {
      addText(cdata);
    } else if (closingTag) {
      const tag = closingTag.toLowerCase();
      const depth = stack.map(frame => frame.tag).lastIndexOf(tag);
      if (depth > 0) {
        while (stack.length > depth + 1) {
          closeUnclosed();
        }
        close();
      } else {
        repaired.add(`unexpected </${tag}>`);
      }
    } else if (openingTag) {
      const attributes = new Map<string, string>();
      let end: RegExpExecArray | null = null;
      attribute.lastIndex = index;
      for (let part = attribute.exec(svg); part; part = attribute.exec(svg)) {
        const [, tagEnd, rawName, doubleQuoted, singleQuoted, unquoted] = part;
        if (tagEnd) {
          end = part;
          break;
        }
        if (/^["']/.test(unquoted ?? '')) {
          break;
        }
        const key = rawName.toLowerCase();
        if (!attributes.has(key)) {
          attributes.set(key, decodeEntities(doubleQuoted ?? singleQuoted ?? unquoted ?? ''));
        }
      }
      if (!end) {
        repaired.add(`unfinished <${openingTag.toLowerCase()}> tag`);
        break;
      }
      index = attribute.lastIndex;

      const tag = openingTag.toLowerCase();
      const parent = stack[stack.length - 1];
      let name = ELEMENTS.get(tag) ?? null;
      // Only `svg` may start a tree
      if (parent.name === null || (parent === root && name !== 'svg') || stack.length > MAX_DEPTH) {
        name = null;
      }
      if (name === null && parent.name !== null) {
        removed.add(`<${tag}>`);
      }
      stack.push({
        tag,
        name,
        props: name === null ? {} : toProps(attributes, removed),
        children: [],
      });
      if (end[0].endsWith('/>') || VOID_ELEMENTS.has(tag)) {
        close();
      }
    }
  }
  while (stack.length > 1) {
    closeUnclosed();
  }

  return {nodes: root.children, removed: Array.from(removed), repaired: Array.from(repaired)};
}

function toProps(attributes: Map<string, string>, removed: Set<string>) {
  const props: Record<string, unknown> = {};

  attributes.forEach((value, key) => {
    if (/^(data|aria)-[a-z0-9_.-]+$/.test(key)) {
      props[key] = value;
      return;
    }
    const name = ATTRIBUTES.get(key);
    const isExternalReference =
      (name === 'href' || name === 'xlink:href') && !value.startsWith('#');

    if (!name || isExternalReference || (CSS_ATTRIBUTES.has(name) && !isSafeCss(value))) {
      removed.add(key);
    } else if (name === 'style') {
      props.style = toStyle(value, removed);
    } else {
      props[PROP_NAMES.get(name) ?? camelCase(name)] = value;
    }
  });

  return props;
}

function toStyle(css: string, removed: Set<string>) {
  const style: Record<string, string> = {};

  css.split(';').forEach(declaration => {
    const colon = declaration.indexOf(':');
    const property = declaration.slice(0, colon).trim().toLowerCase();
    const value = declaration
      .slice(colon + 1)
      .replace(/!\s*important\s*$/i, '')
      .trim();

    if (colon === -1 || !value) {
      return;
    }
    if (STYLE_PROPERTIES.has(property) && isSafeCss(value)) {
      style[camelCase(property)] = value;
    } else {
      removed.add(`style: ${property}`);
    }
  });

  return style;
}

/** Rejects CSS that can load something. Only `url(#local-id)` references are allowed. */
function isSafeCss(value: string) {
  // Escapes and comments can disguise a function name
  if (/\\|\/\*|(image|image-set|cross-fade|element|src|expression)\s*\(/i.test(value)) {
    return false;
  }
  return !/url\s*\(/i.test(value.replace(/url\(\s*(["']?)#[^"'()\s]*\1\s*\)/gi, ''));
}

function decodeEntities(text: string) {
  const named: Record<string, string> = {
    amp: '&',
    lt: '<',
    gt: '>',
    quot: '"',
    apos: "'",
    nbsp: '\u00a0',
  };

  return text.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (entity, body: string) => {
    if (body[0] !== '#') {
      return named[body.toLowerCase()];
    }
    const code = Number(body[1].toLowerCase() === 'x' ? `0${body.slice(1)}` : body.slice(1));
    return code <= 0x10ffff ? String.fromCodePoint(code) : entity;
  });
}

function camelCase(name: string) {
  return name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
}

function words(list: string) {
  return list.trim().split(/\s+/);
}

/** Maps a lower case name to the case SVG expects, the same correction the HTML parser makes. */
function byLowerCase(list: string) {
  return new Map(words(list).map(name => [name.toLowerCase(), name]));
}
