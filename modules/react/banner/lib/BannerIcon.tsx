import {BannerIcon as HeadlessBannerIcon} from '@workday/canvas-kit-headless-react/banner';
import {ExtractProps, createSubcomponent} from '@workday/canvas-kit-react/common';
import {SystemIcon} from '@workday/canvas-kit-react/icon';
import {createStencil, handleCsProp} from '@workday/canvas-kit-styling';
import {CanvasSystemIcon} from '@workday/canvas-system-icons-web';

import {useBannerModel} from './hooks';

export interface BannerIconProps extends Omit<ExtractProps<typeof SystemIcon, never>, 'icon'> {
  /**
   * Icon to show next to label
   */
  icon?: CanvasSystemIcon;
}

export const bannerIconStencil = createStencil({
  base: {
    marginInlineEnd: 0,
  },
});

export const BannerIcon = createSubcomponent('span')({
  displayName: 'Banner.Icon',
  modelHook: useBannerModel,
})<BannerIconProps>((elemProps, Element, model) => {
  return (
    <HeadlessBannerIcon
      as={SystemIcon.as(Element)}
      model={model}
      size={20}
      {...handleCsProp(elemProps, bannerIconStencil())}
    />
  );
});
