import {render} from '@testing-library/react';
import {readFileSync} from 'node:fs';
import React from 'react';
import {hydrateRoot} from 'react-dom/client';
import {renderToString} from 'react-dom/server';
import {act} from 'react-dom/test-utils';

import * as accentIcons from '@workday/canvas-accent-icons-web';
import * as appletIcons from '@workday/canvas-applet-icons-web';
import * as expressiveIcons from '@workday/canvas-expressive-icons-web';
import {Svg} from '@workday/canvas-kit-headless-react/icon';
import * as systemIcons from '@workday/canvas-system-icons-web';
import {CanvasIconTypes, searchIcon} from '@workday/canvas-system-icons-web';

import {parseSvg} from '../lib/parseSvg';

const XMLNS = 'http://www.w3.org/2000/xmlns/';

/** A comparable description of a DOM tree, including namespaces and text nodes */
function describeNode(node: Node): unknown {
  if (!(node instanceof Element)) {
    return node.textContent;
  }
  return [
    node.namespaceURI,
    node.localName,
    Array.from(node.attributes)
      // React creates `xmlns` without a namespace. See the test for this difference below.
      .map(a => `${a.namespaceURI === XMLNS ? '' : (a.namespaceURI ?? '')} ${a.name}=${a.value}`)
      .sort(),
    Array.from(node.childNodes).map(describeNode),
  ];
}

const fromHtml = (svg: string) => {
  const span = document.createElement('span');
  span.innerHTML = svg;
  return describeNode(span);
};

const fromElements = (svg: string) =>
  describeNode(render(<span>{parseSvg(svg).nodes}</span>).container.firstChild!);

const allIcons = [systemIcons, expressiveIcons, accentIcons, appletIcons].flatMap(pack =>
  Object.values(pack as object).filter(
    (icon): icon is {name: string; svg: string} => typeof icon?.svg === 'string'
  )
);

describe('parseSvg', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create the same DOM as innerHTML for every published icon', () => {
    const container = document.createElement('span');
    const different: string[] = [];

    allIcons.forEach(({name, svg}) => {
      container.innerHTML = renderToString(<span>{parseSvg(svg).nodes}</span>);
      if (
        JSON.stringify(describeNode(container.firstChild!)) !== JSON.stringify(fromHtml(svg)) ||
        parseSvg(svg).removed.length ||
        parseSvg(svg).repaired.length
      ) {
        different.push(name);
      }
    });

    expect(allIcons.length).toBeGreaterThan(1900);
    expect(different).toEqual([]);
  });

  it('should create the same DOM on the client for every published icon', () => {
    const different = allIcons.filter(({svg}) => {
      const {container, unmount} = render(<span>{parseSvg(svg).nodes}</span>);
      const result = JSON.stringify(describeNode(container.firstChild!));
      unmount();
      return result !== JSON.stringify(fromHtml(svg));
    });

    expect(different.map(icon => icon.name)).toEqual([]);
  });

  it('should differ from innerHTML only in the namespace of xmlns on the client', () => {
    const {container} = render(<span>{parseSvg(searchIcon.svg).nodes}</span>);
    const svg = container.querySelector('svg')!;

    expect(svg.getAttribute('xmlns')).toBe('http://www.w3.org/2000/svg');
    expect(svg.getAttributeNode('xmlns')!.namespaceURI).toBeNull();
  });

  it.each([
    [
      'gradients, masks and clip paths',
      '<svg viewBox="0 0 8 8"><defs><linearGradient id="a" gradientUnits="userSpaceOnUse" gradientTransform="rotate(9)"><stop offset="0" stop-color="red" stop-opacity=".5"/></linearGradient><radialGradient id="r" fx="1" fr="2" spreadMethod="pad"></radialGradient><clipPath id="c" clipPathUnits="userSpaceOnUse"><rect width="8" height="8"/></clipPath><mask id="m" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse"><circle r="4"/></mask></defs><path fill="url(#a)" clip-path="url(#c)" mask="url( \'#m\' )" d="M0 0h8v8z"/></svg>',
    ],
    [
      'title, desc, local use, symbol and text',
      '<svg xmlns:xlink="http://www.w3.org/1999/xlink" xml:space="preserve" aria-labelledby="t"><title id="t">Tom &amp; &#x4A;erry</title><desc>a &lt; b</desc><symbol id="s" viewBox="0 0 1 1"><path d="M0 0"/></symbol><use href="#s"/><use xlink:href="#s"/><text x="1" y="1" text-anchor="middle" dominant-baseline="central" textLength="4" lengthAdjust="spacing"><tspan dx="1">hi</tspan></text></svg>',
    ],
    [
      'filters, markers and patterns',
      '<svg><filter id="f" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="2" result="b"/><feColorMatrix type="matrix" values="1 0 0 0 0"/><feFlood flood-color="red" flood-opacity=".5"/></filter><marker id="k" markerWidth="2" markerHeight="2" refX="1" refY="1" markerUnits="strokeWidth" orient="auto"/><pattern id="p" patternUnits="userSpaceOnUse" patternContentUnits="userSpaceOnUse" patternTransform="scale(2)"/><line marker-start="url(#k)" marker-mid="url(#k)" marker-end="url(#k)" paint-order="stroke" vector-effect="non-scaling-stroke" transform-origin="1 1" shape-rendering="auto" pointer-events="none" stroke-dasharray="1" stroke-miterlimit="2" enable-background="new" preserveAlpha="true" tabindex="-1" data-x="1" aria-hidden="true"/></svg>',
    ],
    ['mixed case names', '<SVG VIEWBOX="0 0 1 1"><LinearGradient ID="a"></lineargradient></svg>'],
    ['whitespace and comments', '<svg>\n  <path d="M0 0" />\r\n  <g></g>\n</svg>\n'],
    ['an XML declaration', '<?xml version="1.0"?><!DOCTYPE svg><svg><path d="M0 0"/></svg>'],
    ['unquoted and repeated attributes', '<svg width=1 width=2><path d=M0,0/></svg>'],
  ])('should match innerHTML for %s', (_, svg) => {
    const expected = JSON.stringify(fromHtml(svg.replace(/<[?!][^>]*>/g, '')));

    expect(JSON.stringify(fromElements(svg))).toBe(expected);
    expect(parseSvg(svg).removed).toEqual([]);
  });

  it('should apply every attribute it allows the same way innerHTML does', () => {
    // Reads the allowlist from the source so a new entry can't skip this check
    const source = readFileSync('modules/headless-react/icon/lib/parseSvg.ts', 'utf8');
    const lists = source
      .slice(source.indexOf('const PRESENTATION'), source.indexOf('const CSS_ATTRIBUTES'))
      .match(/`[^`]+`/g)!
      .join(' ');
    const names = lists
      .replace(/`|\$\{\w+\}/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(name => !['style', 'href', 'xlink:href'].includes(name));
    const svg = `<svg><path ${names.map(name => `${name}="1"`).join(' ')}/></svg>`;

    expect(fromElements(svg)).toEqual(fromHtml(svg));
  });

  it('should keep allowed style properties', () => {
    const {container} = render(
      <span>
        {
          parseSvg('<svg style="fill: red !important; stroke:url(#a); mix-blend-mode:multiply"/>')
            .nodes
        }
      </span>
    );
    const {style} = container.querySelector('svg')!;

    expect(style.fill).toBe('red');
    expect(style.getPropertyValue('mix-blend-mode')).toBe('multiply');
  });

  it.each([
    ['a script', '<svg><script>window.x=1</script></svg>'],
    ['an event handler', '<svg onload="x()" ONCLICK=x()><path onmouseover="x()"/></svg>'],
    ['an image', '<svg><img src=x onerror=x()><image href="https://a.test/i.png"/></svg>'],
    ['a javascript link', '<svg><a href="javascript:x()"><path/></a></svg>'],
    ['an encoded javascript link', '<svg><use href="&#106;aVa&#x53;cript:x()"/></svg>'],
    ['a data reference', '<svg><use xlink:href="data:image/svg+xml,x"/></svg>'],
    ['an external reference', '<svg><use href="https://a.test/i.svg#a"/></svg>'],
    ['foreignObject', '<svg><foreignObject><iframe src="x"></iframe></foreignObject></svg>'],
    ['a style element', '<svg><style>body{display:none}</style></svg>'],
    ['a style url', '<svg style="fill:url(https://a.test/x); background:red; position:fixed"/>'],
    ['an escaped style url', '<svg><path style="fill:u\\72l(//a.test)"/></svg>'],
    ['an image-set', '<svg><path style="mask:image-set(\'//a.test\' 1x)"/></svg>'],
    ['a vendor image function', '<svg><path style="mask:-moz-image-rect(x(),0,0,0,0)"/></svg>'],
    ['an attr() reference', '<svg><path fill="attr(data-x()"/></svg>'],
    ['an unknown CSS function', '<svg style="filter:paint(x())"/>'],
    ['a url() padded with a non-CSS space', '<svg><path fill="url(&nbsp;#x())"/></svg>'],
    ['a presentation url', '<svg><path fill="url(//a.test/#a)" filter="url( x.svg#f )"/></svg>'],
    [
      'a transform url',
      '<svg><path transform="url(//a.test)"/><linearGradient gradientTransform="url(//a.test)"/><pattern patternTransform="url(//a.test)"/></svg>',
    ],
    ['animation', '<svg><a><animate attributeName="href" values="javascript:x()"/></a></svg>'],
    ['set', '<svg><set attributeName="onmouseover" to="x()"/></svg>'],
    ['namespaced names', '<svg xml:base="x" ev:event="load"><x:script>x()</x:script></svg>'],
    ['HTML at the root', '<img src=x onerror=x()><iframe srcdoc="x"></iframe>'],
    ['mis-nested tags', '<svg><g></svg></g><script>x()</script>'],
    ['CDATA in a script', '<svg><script><![CDATA[x()]]></script></svg>'],
    ['prototype names', '<svg constructor="x" __proto__="y"><constructor/></svg>'],
    ['an unfinished tag', '<svg><path onload="x()'],
  ])('should leave out %s', (_, svg) => {
    const {container} = render(<span>{parseSvg(svg).nodes}</span>);
    const elements = Array.from(container.querySelectorAll('*'));

    expect(elements.map(el => el.localName)).not.toEqual(
      expect.arrayContaining([
        expect.stringMatching(/script|style|iframe|img|image|foreignobject|animate|^set$|^a$/i),
      ])
    );
    expect(container.innerHTML).not.toMatch(
      /\son|javascript:|data:|a\.test|x\(\)|position|background|xml:base/i
    );
  });

  it.each([
    ['a missing </svg>', '<svg><path d="M0 0"/>', '<svg> is never closed'],
    ['an extra closing tag', '<svg><path/></g></svg>', 'unexpected </g>'],
    ['an unclosed last shape', '<svg><path d="M0 0"></svg>', '<path> is never closed'],
    ['an unclosed earlier shape', '<svg><rect><circle r="4"/></svg>', '<rect> is never closed'],
    [
      'a missing quote',
      '<svg><path d="M0 0/></svg>',
      'unfinished <path> tag, <svg> is never closed',
    ],
  ])('should repair %s like innerHTML and warn', (_, svg, problem) => {
    const consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const icon = {type: 'system' as const, svg};
    const {container} = render(<Svg src={icon} type={CanvasIconTypes.System} />);

    const parsed = document.createElement('span');
    parsed.innerHTML = svg;

    expect(Array.from(container.firstChild!.childNodes, describeNode)).toEqual(
      Array.from(parsed.childNodes, describeNode)
    );
    expect(consoleWarn).toHaveBeenCalledWith(`Svg repaired malformed markup: ${problem}`);
  });

  it('should keep the CSS functions an icon may need', () => {
    const style =
      'fill: rgb(0 0 0); stroke: var(--a, hsl(0 0% 0%)); transform: translate(1px, 2px) rotate(9deg); width: calc(1px + (2px)); filter: drop-shadow(0 0 1px red) url(#f); clip-path: inset(1px)';

    expect(parseSvg(`<svg style="${style}"/>`).removed).toEqual([]);
  });

  // Without the limits these take from several seconds to more than a minute
  it.each([
    ['an unfinished closing tag', '<svg></' + 'a'.repeat(400000)],
    ['unmatched closing tags', '<svg>' + '<g>'.repeat(50000) + '</x>'.repeat(50000)],
    ['deeply nested tags', '<svg>' + '<g>'.repeat(50000) + '<g></g>'.repeat(50000)],
    ['a long CSS identifier', `<svg fill="${'a'.repeat(400000)}"/>`],
  ])(
    'should quickly read %s',
    (_, svg) => {
      const start = performance.now();
      parseSvg(svg);

      expect(performance.now() - start).toBeLessThan(2000);
    },
    120000
  );

  it('should not overflow the stack on many sibling elements', () => {
    const {nodes} = parseSvg('<svg>' + '<g/>'.repeat(200000) + '</svg>');

    expect(nodes).toHaveLength(1);
  });

  it('should stop at elements nested too deeply and keep what came before', () => {
    const {nodes, removed, repaired} = parseSvg(
      '<svg><path/>' + '<g>'.repeat(300) + '</g>'.repeat(300) + '<circle/></svg>'
    );
    const {container} = render(<span>{nodes}</span>);

    expect(container.querySelector('svg > path')).toBeInTheDocument();
    expect(container.querySelector('circle')).toBeNull();
    expect(container.querySelectorAll('g').length).toBeLessThanOrEqual(256);
    expect(removed).toEqual(['elements nested more than 256 deep']);
    expect(repaired).toEqual([]);
  });

  it.each(['&#0;', '&#xD800;', '&#xDFFF;', '&#x110000;'])(
    'should replace the invalid character reference %s like innerHTML',
    reference => {
      const svg = `<svg><title>a${reference}b</title></svg>`;

      expect(fromElements(svg)).toEqual(fromHtml(svg));
    }
  );

  it('should keep what follows a void element', () => {
    const {container} = render(<span>{parseSvg('<svg><img src="x"><path/></svg>').nodes}</span>);

    expect(container.querySelector('svg > path')).toBeInTheDocument();
  });

  it('should treat comments and CDATA as text, not markup', () => {
    const svg = '<svg><!-- <script> --><title><![CDATA[<b>]]></title></svg>';
    const {container} = render(<span>{parseSvg(svg).nodes}</span>);

    expect(container.querySelector('title')).toHaveTextContent('<b>');
    expect(container.querySelector('script, b')).toBeNull();
  });

  it.each([
    '',
    '<',
    '<svg',
    '<svg><!--',
    '<svg a="',
    '&#99999999;',
    '</g>',
    '<g>'.repeat(5000),
    '<svg>' + '<g>'.repeat(5000),
  ])('should not throw for %#', svg => {
    expect(() => render(<span>{parseSvg(svg).nodes}</span>)).not.toThrow();
  });

  it('should hydrate server markup without a mismatch', () => {
    const consoleError = vi.spyOn(console, 'error');
    const icon = {
      type: 'system' as const,
      svg: '<svg>\n  <title>A &amp; B</title>\n  <path d="M0 0" style="fill:red"/>\n</svg>\n',
    };
    const element = <Svg src={icon} type={CanvasIconTypes.System} />;
    const container = document.createElement('div');
    container.innerHTML = renderToString(element);
    const path = container.querySelector('path');
    const onRecoverableError = vi.fn();

    act(() => {
      hydrateRoot(container, element, {onRecoverableError});
    });

    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(consoleError).not.toHaveBeenCalled();
    expect(container.querySelector('path')).toBe(path);
  });

  it('should hydrate every published icon without a mismatch', () => {
    const consoleError = vi.spyOn(console, 'error');
    const element = (
      <>
        {allIcons.map(({svg}, index) => (
          <span key={index}>{parseSvg(svg).nodes}</span>
        ))}
      </>
    );
    const container = document.createElement('div');
    container.innerHTML = renderToString(element);
    const onRecoverableError = vi.fn();

    act(() => {
      hydrateRoot(container, element, {onRecoverableError});
    });

    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(consoleError).not.toHaveBeenCalled();
  }, 30000);

  it('should warn once about markup that was left out', () => {
    const consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const icon = () => ({...searchIcon, svg: '<svg onload="x()"><script/></svg>'});

    render(
      <>
        <Svg src={icon()} type={CanvasIconTypes.System} />
        <Svg src={icon()} type={CanvasIconTypes.System} />
      </>
    );

    expect(consoleWarn).toHaveBeenCalledTimes(1);
    expect(consoleWarn).toHaveBeenCalledWith(
      "Svg left out markup that isn't allowed in an icon: onload, <script>"
    );
  });

  it('should render a new string when the same icon object changes', () => {
    const icon = {...searchIcon};
    const {container, rerender} = render(<Svg src={icon} type={CanvasIconTypes.System} />);

    icon.svg = '<svg class="changed"></svg>';
    rerender(<Svg src={icon} type={CanvasIconTypes.System} />);

    expect(container.querySelector('svg')).toHaveClass('changed');
  });
});
