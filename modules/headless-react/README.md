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

## Icons

`Svg` and `SystemIcon` render a Canvas icon with no styles:

```tsx
import {SystemIcon} from '@workday/canvas-kit-headless-react/icon';
import {accountsIcon} from '@workday/canvas-system-icons-web';

<SystemIcon icon={accountsIcon} />;
```

The icon's SVG string is turned into React elements and is never inserted as HTML. Only listed
elements, attributes and CSS properties are created, so scripts, `<style>` elements, animations,
links and references outside the SVG are left out. Don't pass a string from a source you don't
trust.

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
