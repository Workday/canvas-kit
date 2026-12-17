import {cleanup} from '@testing-library/react';

import {resetUniqueIdCount} from '@workday/canvas-kit-react/common';
import {getCache} from '@workday/canvas-kit-styling';

/** Renders one state of a component into `document.body`, including any interaction needed. */
export type ParityCase = () => void;

/**
 * Generated class names (`css-*`, or the short names stencils generate), keyframe names and
 * generated CSS variables (`--` not followed by the `cnvs-` token prefix) depend on module
 * evaluation order. They're
 * replaced in order of first appearance so the output only changes when the styled output does.
 */
const isGeneratedName = (name: string, generatedClassNames: Set<string>) =>
  generatedClassNames.has(name) || /^--(?!cnvs-)/.test(name);

function canonicalize(text: string, generatedClassNames: Set<string>) {
  const names = new Map<string, string>();

  // Keyframe names are hashed too, but only the ones used by `animation-name` are generated.
  Array.from(text.matchAll(/animation-name:\s*([\w-]+)/g), match => match[1]).forEach(name =>
    generatedClassNames.add(name)
  );

  return text.replace(/[\w-]+/g, name => {
    if (!isGeneratedName(name, generatedClassNames)) {
      return name;
    }
    const canonicalName = names.get(name) ?? `#${names.size}`;
    names.set(name, canonicalName);
    return canonicalName;
  });
}

/**
 * React's `useId` counter is shared by every render in the file, so a case's ids (`«r9»`, and ids
 * derived from them like `r9-0`) depend on the cases rendered before it. Number them per case.
 */
function canonicalizeReactIds(text: string) {
  const ids = [...new Set(Array.from(text.matchAll(/«(r[0-9a-z]+)»/g), match => match[1]))];

  return ids.reduce(
    (result, id, index) => result.replace(new RegExp(`(?<![\\w-])${id}(?!\\w)`, 'g'), `r#${index}`),
    text
  );
}

function registeredCSS(className: string) {
  const css = getCache().registered[className];
  return typeof css === 'string' ? css : '<unregistered>';
}

/**
 * The values of `animation-name` and `animation` shorthand declarations, split into words. Shorthand
 * values also hold durations and timing functions, so only words with a keyframes rule are names.
 */
const animationWords = (css: string) =>
  Array.from(css.matchAll(/animation(?:-name)?:\s*([^;}]+)/g), match =>
    match[1].trim().split(/[\s,]+/)
  ).flat();

/**
 * Emotion doesn't register keyframes by name, but it does insert each one as its own style rule.
 * When two rules share a name, the later one applies, as in the browser.
 */
function keyframesRule(name: string) {
  return getCache()
    .sheet.tags.map(tag => tag.textContent ?? '')
    .filter(rule => rule.startsWith(`@keyframes ${name}{`))
    .pop();
}

/** The keyframes a registered class uses, as `[name, rule]` pairs. */
function referencedKeyframes(css: string) {
  return animationWords(css).flatMap(name => {
    const rule = keyframesRule(name);
    return rule ? [[name, rule] as const] : [];
  });
}

/**
 * Attributes only record the initial state of a form control. These properties are what `:checked`
 * and `:indeterminate` actually match, and they can change without an attribute changing.
 */
function liveProperties(element: Element) {
  if (element instanceof HTMLInputElement) {
    return `checked=${element.checked} indeterminate=${element.indeterminate} value="${element.value}"`;
  }
  if (element instanceof HTMLSelectElement || element instanceof HTMLTextAreaElement) {
    return `value="${element.value}"`;
  }
  return '';
}

/**
 * One line per element, text node and class. Attributes are sorted (their order has no effect on
 * rendering) and `class` is replaced by one line per class with the CSS Emotion registered for it,
 * followed by the keyframes that CSS uses.
 */
function serialize(root: Element, generatedClassNames: Set<string>) {
  const lines: string[] = [];

  const walk = (element: Element, depth: number) => {
    const indent = '  '.repeat(depth);
    const attributes = Array.from(element.attributes)
      .filter(attribute => attribute.name !== 'class')
      .map(attribute => `${attribute.name}="${attribute.value}"`)
      .sort()
      .join(' ');

    lines.push(`${indent}<${element.tagName.toLowerCase()} ${attributes}>`);

    const properties = liveProperties(element);
    if (properties) {
      lines.push(`${indent}  properties: ${properties}`);
    }

    element.classList.forEach(className => {
      const isEmotionClass = className.startsWith('css-');
      if (isEmotionClass || /^m[a-z0-9]+$/.test(className)) {
        generatedClassNames.add(className);
      }
      const css = isEmotionClass ? registeredCSS(className) : '';
      lines.push(`${indent}  .${className} ${css}`);
      referencedKeyframes(css).forEach(([name, rule]) => {
        generatedClassNames.add(name);
        lines.push(`${indent}    ${rule}`);
      });
    });

    element.childNodes.forEach(node => {
      const text = node.textContent?.trim();
      if (node.nodeType === Node.TEXT_NODE && text) {
        lines.push(`${indent}  "${text}"`);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        walk(node as Element, depth + 1);
      }
    });
  };

  walk(root, 0);
  return lines.join('\n');
}

/**
 * Renders each case and returns the DOM and registered CSS of `document.body` for all of them as
 * one canonicalized string. Cases are rendered in isolation: the DOM is cleaned up and ids restart
 * before each one, so a case's output doesn't depend on the cases before it.
 */
export function fingerprintCases(cases: Record<string, ParityCase>) {
  const generatedClassNames = new Set<string>();

  const sections = Object.entries(cases).map(([label, renderCase]) => {
    cleanup();
    resetUniqueIdCount();
    renderCase();
    return `### ${label}\n${canonicalizeReactIds(serialize(document.body, generatedClassNames))}`;
  });
  cleanup();

  return canonicalize(`${sections.join('\n\n')}\n`, generatedClassNames);
}
