import * as React from 'react';

import {createSubcomponent} from '@workday/canvas-kit-headless-react/common';

import {useBannerLabel, useBannerModel} from './hooks';

export interface BannerLabelProps {
  /**
   * The text of the Banner.
   */
  children: React.ReactNode;
}

/**
 * The text of a `Banner`, as a `div`. Its `id` is `label-${model.state.id}`.
 */
export const BannerLabel = createSubcomponent('div')({
  displayName: 'Banner.Label',
  modelHook: useBannerModel,
  elemPropsHook: useBannerLabel,
})<BannerLabelProps>(({children, ...elemProps}, Element) => {
  return <Element {...elemProps}>{children}</Element>;
});
