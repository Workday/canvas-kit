import * as React from 'react';

import {BannerActionText as HeadlessBannerActionText} from '@workday/canvas-kit-headless-react/banner';
import {ExtractProps, createSubcomponent} from '@workday/canvas-kit-react/common';
import {Box, mergeStyles} from '@workday/canvas-kit-react/layout';
import {createStencil} from '@workday/canvas-kit-styling';

import {useBannerModel} from './hooks';

export interface BannerActionTextProps extends ExtractProps<typeof Box, never> {
  /**
   * The text of the Banner action.
   * @default 'View All'
   */
  children?: React.ReactNode;
}

export const actionBarTextStencil = createStencil({
  base: {
    textDecoration: 'underline',
    display: 'inline',
  },
  modifiers: {
    isSticky: {
      true: {
        display: 'none',
      },
    },
  },
});

export const BannerActionText = createSubcomponent('span')({
  displayName: 'Banner.ActionTextText',
  modelHook: useBannerModel,
})<BannerActionTextProps>(({children, ...elemProps}, Element, model) => {
  return (
    <HeadlessBannerActionText
      as={Element}
      model={model}
      {...mergeStyles(elemProps, actionBarTextStencil({isSticky: model.state.isSticky}))}
    >
      {children}
    </HeadlessBannerActionText>
  );
});
