import {createSubcomponent} from '@workday/canvas-kit-headless-react/common';
import {
  SystemIcon,
  SystemIconProps,
  SystemIconSource,
} from '@workday/canvas-kit-headless-react/icon';

import {useBannerIcon, useBannerModel} from './hooks';

export interface BannerIconProps extends Omit<SystemIconProps, 'icon'> {
  /**
   * Icon to show next to label
   */
  icon?: SystemIconSource;
}

/**
 * The icon of a `Banner`: `exclamationTriangleIcon`, or `exclamationCircleIcon` when the model's
 * `hasError` is true. `as` replaces the icon component, which defaults to the headless
 * {@link SystemIcon}.
 */
export const BannerIcon = createSubcomponent(SystemIcon)({
  displayName: 'Banner.Icon',
  modelHook: useBannerModel,
  elemPropsHook: useBannerIcon,
})<BannerIconProps>((elemProps, Element, model) => {
  return (
    <Element
      data-part={model.state.hasError ? 'exclamation-circle-icon' : 'exclamation-triangle-icon'}
      {...elemProps}
    />
  );
});
