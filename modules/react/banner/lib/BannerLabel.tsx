import * as React from 'react';

import {BannerLabel as HeadlessBannerLabel} from '@workday/canvas-kit-headless-react/banner';
import {ExtractProps, createSubcomponent} from '@workday/canvas-kit-react/common';
import {Flex, mergeStyles} from '@workday/canvas-kit-react/layout';
import {createStencil} from '@workday/canvas-kit-styling';

import {useBannerModel} from './hooks';

export interface BannerLabelProps extends ExtractProps<typeof Flex, never> {
  /**
   * The text of the Banner.
   */
  children: React.ReactNode;
}

export const bannerLabelStencil = createStencil({
  base: {
    display: 'flex',
    flex: '1 1 0%',
  },
});

export const BannerLabel = createSubcomponent('div')({
  displayName: 'Banner.Label',
  modelHook: useBannerModel,
})<BannerLabelProps>(({children, ...elemProps}, Element, model) => {
  return (
    <HeadlessBannerLabel
      as={Element}
      model={model}
      {...mergeStyles(elemProps, bannerLabelStencil())}
    >
      {children}
    </HeadlessBannerLabel>
  );
});
