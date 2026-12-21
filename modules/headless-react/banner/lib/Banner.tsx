import * as React from 'react';

import {createContainer} from '@workday/canvas-kit-headless-react/common';

import {BannerActionText} from './BannerActionText';
import {BannerIcon} from './BannerIcon';
import {BannerLabel} from './BannerLabel';
import {useBannerModel} from './hooks';

export interface BannerProps {
  /**
   * Children of the Banner. Should contain a `<Banner.Label>` a <Banner.Icon> and an optional `<Banner.ActionText>`
   */
  children?: React.ReactNode;
}

/**
 * A `button` that holds a banner's icon, label and call to action, with no styles. Its model holds
 * `hasError`, `isSticky` and the `id` its subcomponents build their ids from.
 */
export const Banner = createContainer('button')({
  displayName: 'Banner',
  modelHook: useBannerModel,
  subComponents: {
    /**
     * `Banner.Icon` is a headless {@link SystemIcon}. The icon defaults to exclamationTriangleIcon
     * or exclamationCircleIcon when the model's hasError is true.
     */
    Icon: BannerIcon,
    /**
     * `Banner.Label` is a div element. It gets the id `label-${model.state.id}`.
     */
    Label: BannerLabel,
    /**
     * `Banner.ActionText` is a span element. It gets the id `action-${model.state.id}`.
     */
    ActionText: BannerActionText,
  },
})<BannerProps>(({children, ...elemProps}, Element) => {
  return <Element {...elemProps}>{children}</Element>;
});
