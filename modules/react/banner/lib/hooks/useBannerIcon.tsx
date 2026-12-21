import {
  useBannerModel,
  useBannerIcon as useHeadlessBannerIcon,
} from '@workday/canvas-kit-headless-react/banner';
import {createElemPropsHook} from '@workday/canvas-kit-react/common';
import {CanvasSystemIcon} from '@workday/design-assets-types';

/**
 * Returns the icon `Banner.Icon` shows, based on the model's `hasError`, and the icon's size.
 */
export const useBannerIcon = createElemPropsHook(useBannerModel)(model => {
  return {
    icon: useHeadlessBannerIcon(model).icon as CanvasSystemIcon,
    size: 20,
  };
});
