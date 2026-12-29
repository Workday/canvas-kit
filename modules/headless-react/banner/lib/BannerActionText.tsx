import * as React from 'react';

import {createSubcomponent} from '@workday/canvas-kit-headless-react/common';

import {useBannerActionText, useBannerModel} from './hooks';

export interface BannerActionTextProps {
  /**
   * The text of the Banner action.
   * @default 'View All'
   */
  children?: React.ReactNode;
}

/**
 * The call to action of a `Banner`, as a `span`. Its `id` is `action-${model.state.id}`. Hide it
 * yourself when the banner is sticky.
 */
export const BannerActionText = createSubcomponent('span')({
  displayName: 'Banner.ActionText',
  modelHook: useBannerModel,
  elemPropsHook: useBannerActionText,
})<BannerActionTextProps>(({children = 'View All', ...elemProps}, Element) => {
  return <Element {...elemProps}>{children}</Element>;
});
