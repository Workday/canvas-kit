# Canvas Kit Headless React

Canvas Kit's behavior, accessibility and markup as React components, models and `elemProps` hooks,
with no styles and no Emotion. Use it with Tailwind, CSS Modules or plain CSS.

`@workday/canvas-kit-react` and `@workday/canvas-kit-preview-react` will build their styled
components on this package.

> This package is a work in progress. The shared behavior (component and model factories, the
> collection and popup basics, `AccessibleHide`) has moved in from `@workday/canvas-kit-react`.
> Components follow in later changes.

## Installation

```sh
npm install @workday/canvas-kit-headless-react
```

`react` and `react-dom` (`>=17.0`) are peer dependencies.

## Focus ring

Headless components have no focus ring, and you need one. The package includes an optional
stylesheet:

```css
/* before your own CSS */
@import '@workday/canvas-kit-headless-react/focus-ring.css';
```

With Tailwind v4, import it before `tailwindcss` and declare the layer order first, so utilities
override the ring and Tailwind's base reset doesn't replace it in Firefox:

```css
@layer theme, base, canvas-headless, components, utilities;
@import '@workday/canvas-kit-headless-react/focus-ring.css';
@import 'tailwindcss';
```

It rings every `:focus-visible` element on the page, the indicator of a visually hidden checkbox or
radio input, and items marked `data-focus`. Your own CSS overrides it without `!important`. Set
`--wdt-focus-ring-outer` and `--wdt-focus-ring-inner` to change its colors. The comment at the top of
`focus-ring.css` has the details.

## Keep Canvas Kit packages on the same version

Canvas Kit versions every package together. Styled components and headless components share model
contexts, so only one copy of this package can be installed. Keep every `@workday/canvas-kit-*`
package on the same version.

## What this package doesn't include

This package never imports `@emotion/*`, `@workday/canvas-kit-styling`, `@workday/canvas-tokens-web`
or `@workday/canvas-kit-react`. An ESLint rule enforces this for everything under
`modules/headless-react`. Headless components emit no styles. Style them with
[`@workday/canvas-tokens-web`](https://www.npmjs.com/package/@workday/canvas-tokens-web) CSS
variables or any other approach you like. `@workday/canvas-system-icons-web` is allowed.
