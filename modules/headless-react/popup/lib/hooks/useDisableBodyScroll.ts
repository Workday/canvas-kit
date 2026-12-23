import React from 'react';

import {createElemPropsHook} from '@workday/canvas-kit-headless-react/common';

import {usePopupModel} from './usePopupModel';

/**
 * Disables body scroll by setting an inline `overflow: hidden !important` on the body element. This
 * effectively prevents page scrolling while the popup is visible. The body's previous inline
 * `overflow` is restored when the popup is hidden.
 *
 * This should be used with popup elements that hide all other content and force the user to accept
 * or dismiss the popup before continuing (i.e. Modals).
 */
export const useDisableBodyScroll = createElemPropsHook(usePopupModel)(model => {
  const visible = model.state.visibility !== 'hidden';

  React.useLayoutEffect(() => {
    if (!visible) {
      return;
    }

    const {style} = document.body;
    const previousValue = style.getPropertyValue('overflow');
    const previousPriority = style.getPropertyPriority('overflow');
    style.setProperty('overflow', 'hidden', 'important');

    return () => {
      if (previousValue) {
        style.setProperty('overflow', previousValue, previousPriority);
      } else {
        style.removeProperty('overflow');
      }
    };
  }, [visible]);

  return {};
});
