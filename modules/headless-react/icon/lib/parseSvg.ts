import React from 'react';

/**
 * Turns an SVG string into React elements. Only the elements, attributes and CSS properties listed
 * here are created. Everything else is left out, so no part of the string is ever parsed as HTML.
 * Basic mistakes, such as a tag that is never closed, are repaired the way a browser would.
 *
 * This is a security boundary that may be handed a hostile string. Anything new must be allowed by
 * name, and reading a string must take time in proportion to its length.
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

// Transform lists are written as function calls, so they get the same check as CSS
const CSS_ATTRIBUTES = new Set(
  words(`${PRESENTATION_ATTRIBUTES} transform gradientTransform patternTransform`)
);

const STYLE_PROPERTIES = new Set(
  words(
    `${PRESENTATION_ATTRIBUTES} transform mix-blend-mode isolation width height max-width max-height`
  )
);

// The CSS functions a value may call. An empty name is a plain group, such as inside `calc()`.
// `url()` isn't listed: only a reference to an ID in the page is allowed, which is checked apart.
const CSS_FUNCTIONS = new Set([
  '',
  ...words(
    `rgb rgba hsl hsla hwb lab lch oklab oklch color color-mix light-dark var calc min max clamp
    matrix matrix3d translate translatex translatey translatez translate3d scale scalex scaley
    scalez scale3d rotate rotatex rotatey rotatez rotate3d skew skewx skewy perspective blur
    brightness contrast drop-shadow grayscale hue-rotate invert opacity saturate sepia inset circle
    ellipse polygon path rect xywh`
  ),
]);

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

// Finding the tag a closing tag belongs to means searching the open tags, so their number is capped
const MAX_DEPTH = 256;

// Comments, CDATA, declarations, closing tags, then the start of an opening tag. What may follow a
// closing tag's name can't also be part of the name, or an unfinished tag takes quadratic time.
const MARKUP =
  /<!--(?:>|->|[\s\S]*?--!?>)|<!\[CDATA\[([\s\S]*?)\]\]>|<!(?!--|\[CDATA\[)[^>]*>|<\?[^>]*>|<\/([a-z][^\s/>]*)(?:[\s/][^>]*)?>|<\/(?![a-z])[^>]*>|<([a-z][^\s/>]*)/iy;
const ATTRIBUTE = /[\s/]*(?:(>)|([^\s/>][^\s/>=]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]*)))?)/y;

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
    // Passed as a prop because spreading a very long list into arguments overflows the stack
    siblings.push(
      React.createElement(name, {
        ...props,
        key: siblings.length,
        children: content.length > 1 ? content : content[0],
      })
    );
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

    MARKUP.lastIndex = start;
    const match = MARKUP.exec(svg);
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
    index = MARKUP.lastIndex;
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
      const tag = openingTag.toLowerCase();
      const startTag = readStartTag(svg, index);
      if (!startTag) {
        repaired.add(`unfinished <${tag}> tag`);
        break;
      }
      index = startTag.end;

      if (stack.length > MAX_DEPTH) {
        removed.add(`elements nested more than ${MAX_DEPTH} deep`);
        while (stack.length > 1) {
          close();
        }
        break;
      }

      const parent = stack[stack.length - 1];
      let name = ELEMENTS.get(tag) ?? null;
      // Only `svg` may start a tree
      if (parent.name === null || (parent === root && name !== 'svg')) {
        name = null;
      }
      if (name === null && parent.name !== null) {
        removed.add(`<${tag}>`);
      }
      stack.push({
        tag,
        name,
        props: name === null ? {} : toProps(startTag.attributes, removed),
        children: [],
      });
      if (startTag.selfClosing || VOID_ELEMENTS.has(tag)) {
        close();
      }
    }
  }
  while (stack.length > 1) {
    closeUnclosed();
  }

  return {nodes: root.children, removed: Array.from(removed), repaired: Array.from(repaired)};
}

/**
 * Reads the attributes and end of an opening tag, starting after its name. Returns `null` when the
 * tag is never finished.
 */
function readStartTag(svg: string, index: number) {
  const attributes = new Map<string, string>();

  ATTRIBUTE.lastIndex = index;
  for (let match = ATTRIBUTE.exec(svg); match; match = ATTRIBUTE.exec(svg)) {
    const [text, tagEnd, rawName, doubleQuoted, singleQuoted, unquoted] = match;
    if (tagEnd) {
      return {attributes, end: ATTRIBUTE.lastIndex, selfClosing: text.endsWith('/>')};
    }
    // A quote that is never closed
    if (/^["']/.test(unquoted ?? '')) {
      break;
    }
    const key = rawName.toLowerCase();
    if (!attributes.has(key)) {
      attributes.set(key, decodeEntities(doubleQuoted ?? singleQuoted ?? unquoted ?? ''));
    }
  }
  return null;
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

/** Allows only known CSS functions, so a value can't load anything from outside the page */
function isSafeCss(value: string) {
  // Escapes and comments can disguise a function name
  if (/\\|\/\*/.test(value)) {
    return false;
  }
  // Only CSS whitespace may pad the ID, since anything else becomes part of a relative URL
  const rest = value.replace(/url\([\t\n\f\r ]*(["']?)#[^"'()\s]*\1[\t\n\f\r ]*\)/gi, ' ');
  // The second alternative steps over other words whole, which keeps this linear
  const tokens = rest.match(/[a-z0-9_-]*\(|[a-z0-9_-]+/gi) ?? [];

  return tokens.every(
    token => !token.endsWith('(') || CSS_FUNCTIONS.has(token.slice(0, -1).toLowerCase())
  );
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

  return text.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (_, body: string) => {
    if (body[0] !== '#') {
      return named[body.toLowerCase()];
    }
    const code = Number(body[1].toLowerCase() === 'x' ? `0${body.slice(1)}` : body.slice(1));
    // A browser replaces a code that isn't a character, and the server and client must agree
    const isCharacter = code > 0 && code <= 0x10ffff && (code < 0xd800 || code > 0xdfff);
    return isCharacter ? String.fromCodePoint(code) : '\ufffd';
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
