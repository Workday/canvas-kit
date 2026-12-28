import React from 'react';

import {
  CanvasBrandStyleContext,
  CanvasThemeAttributeContext,
  isElementRTL,
  useLocalRef,
} from '@workday/canvas-kit-headless-react/common';
import {PopupStack} from '@workday/canvas-kit-popup-stack';

/**
 * Returns the `data-theme` of the closest themed ancestor of `element`, ignoring `<html>` and
 * `<body>`: the popup container is appended to `<body>`, so it already inherits a theme set there.
 */
const getScopedThemeAttribute = (element: Element): string | undefined => {
  const themed = element.closest('[data-theme]');
  const doc = element.ownerDocument;
  if (!themed || themed === doc.documentElement || themed === doc.body) {
    return undefined;
  }
  return themed.getAttribute('data-theme') || undefined;
};

/**
 * **Note:** If you're using {@link Popper}, you do not need to use this hook directly.
 *
 * This hook will add the `stackRef` element to the {@link PopupStack} on mount and remove on unmount. If
 * you use `Popper`, the popper `stackRef` is automatically added/removed from the `PopupStack`. The
 * `PopupStack` is required for proper z-index values to ensure Popups are rendered correct. It is
 * also required for global listeners like click outside or escape key closing a popup. Without the
 * `PopupStack`, all popups will close rather than only the topmost one.
 *
 * If `ref` is provided, it will be the same as `stackRef`. If `ref` is not provided`,
 * this hook will create one and return it.
 *
 * This hook should be used by all stacked UIs unless using the `Popper` component.
 *
 * ```tsx
 * const model = usePopupModel();
 * usePopupStack(model.state.stackRef, model.state.targetRef);
 *
 * // add some popup functionality
 * useCloseOnOutsideClick(model);
 * useCloseOnEscape(model);
 *
 * return (
 *   <>
 *     <button ref={model.state.targetRef}>Open Popup</button>
 *     {model.state.visibility !== 'hidden'
 *       ? ReactDOM.createPortal(<div>Popup Contents</div>, model.state.stackRef.current)
 *       : null}
 *   </>
 * );
 * ```
 *
 * @param ref This ref will be managed by the PopupStack and should not be managed by React. Do
 * not apply this stackRef to a React element. Doing so will result in an error. Instead, use this
 * `stackRef` directly with `ReactDOM.createPortal(<YourComponent>, stackRef.current!)`. This is
 * definitely strange for React code, but is necessary for the PopupStack to remain framework
 * agnostic and flexible to integrate with existing `PopupStack` systems. If not provided, this hook
 * will create one and return that `stackRef` instead.
 * @param target Usually the trigger of a popup. This will fix `bringToTop` and should be provided
 * by all ephemeral-type popups (like Tooltips, Select menus, etc). It will also add in clickOutside
 * detection.
 */
export const usePopupStack = <E extends HTMLElement>(
  ref?: React.Ref<E>,
  target?: HTMLElement | React.RefObject<HTMLElement>
): React.RefObject<HTMLElement> => {
  const {elementRef, localRef} = useLocalRef(ref);

  // Read brand style from the context provided by CanvasProvider
  const style = React.useContext(CanvasBrandStyleContext);
  const themeAttribute = React.useContext(CanvasThemeAttributeContext);
  const firstLoadRef = React.useRef(true); // React 19 can call a useState more than once, so we need to track if we've already created a container

  // useState function input ensures we only create a container once.
  const [popupRef] = React.useState(() => {
    if (firstLoadRef.current) {
      const container = PopupStack.createContainer();
      elementRef(container as E);
      firstLoadRef.current = false;
      return container;
    }
    return localRef.current;
  });

  // Forward only CSS custom properties to the popup container when a theme was provided via
  // CanvasProvider. We do NOT apply defaultBranding (className) so we don't create a cascade
  // barrier. Filter to `--*` keys and string values so consumer layout styles from the provider
  // are not copied onto the popup stack. Runs before PopupStack.add to avoid a theme flash.
  React.useLayoutEffect(() => {
    const element = localRef.current;
    if (!element) {
      return undefined;
    }
    const styleKeys = Object.keys(style).filter(key => key.startsWith('--'));
    if (styleKeys.length === 0) {
      return undefined;
    }
    for (const key of styleKeys) {
      const value = style[key as keyof typeof style];
      if (typeof value !== 'string') {
        continue;
      }
      element.style.setProperty(key, value);
    }
    // No cleanup: leave theme on container so reopening doesn't flash
    return undefined;
  }, [localRef, style]);

  // Forward `data-theme` so the popup container matches the same attribute selector the token
  // stylesheet scopes its variables to (e.g. `[data-theme="sana-canvas"]`). Portals render under
  // `document.body`, outside the themed subtree, so without this none of those variables
  // resolve — and unlike the inline styles above, this covers the *whole* theme (palette, shape,
  // depth, type), not just the brand vars the theme object enumerates. A CanvasProvider value
  // wins; otherwise the attribute is read from the DOM around the target (or the focused element
  // when there's no target), so a `data-theme` on any wrapper works without a provider. Runs
  // before PopupStack.add to avoid a theme flash.
  React.useLayoutEffect(() => {
    const element = localRef.current;
    if (!element) {
      return undefined;
    }
    let value = themeAttribute;
    if (!value) {
      const targetEl = target ? ('current' in target ? target.current : target) : undefined;
      const active = typeof document !== 'undefined' ? document.activeElement : null;
      const start = targetEl ?? (active && !element.contains(active) ? active : undefined);
      value = start ? getScopedThemeAttribute(start) : undefined;
    }
    if (value) {
      element.setAttribute('data-theme', value);
    } else {
      element.removeAttribute('data-theme');
    }
    // No unmount cleanup: leave theme on container so reopening doesn't flash
    return undefined;
  }, [localRef, target, themeAttribute]);

  // We useLayoutEffect to ensure proper timing of registration of the element to the popup stack.
  // Without this, the timing is unpredictable when mixed with other frameworks. Other frameworks
  // should also register as soon as the element is available
  React.useLayoutEffect(() => {
    if (popupRef !== localRef.current) {
      throw Error(
        `The 'ref' passed to usePopupStack should not be applied to a React element. This will cause a runtime error where the PopupStack and React compete for the element. Instead use ReactDOM.createPortal(<YourComponent />, ref.current)`
      );
    }
    const targetEl = target
      ? 'current' in target
        ? target.current || undefined
        : target
      : undefined;
    const element = localRef.current!;

    PopupStack.add({element: element, owner: targetEl});
    return () => {
      PopupStack.remove(element);
    };
  }, [localRef, target, popupRef]);

  // The direction will properly follow the theme via React context, but portals lose the `dir`
  // hierarchy, so we'll add it back here. When there's no target (e.g. consumer doesn't use
  // Popup.Target), find the nearest element with a `dir` attribute: start from the focused element
  // (the trigger) or body, then use closest('[dir]'). Prefer reading getAttribute('dir') when
  // present to avoid getComputedStyle.
  React.useLayoutEffect(() => {
    const targetEl = target ? ('current' in target ? target.current : target) : undefined;
    let elementToCheck: Element | undefined = targetEl ?? undefined;
    if (elementToCheck == null && typeof document !== 'undefined') {
      const active = document.activeElement;
      const container = localRef.current;
      const start = active && container && !container.contains(active) ? active : document.body;
      elementToCheck = start.closest('[dir]') ?? document.documentElement;
    }
    if (elementToCheck) {
      const explicitDir = elementToCheck.getAttribute('dir');
      const isRTL =
        explicitDir != null ? explicitDir.toLowerCase() === 'rtl' : isElementRTL(elementToCheck);
      if (isRTL) {
        localRef.current?.setAttribute('dir', 'rtl');
      } else {
        localRef.current?.setAttribute('dir', 'ltr');
      }
    }
  }, [localRef, target]);

  return localRef;
};
