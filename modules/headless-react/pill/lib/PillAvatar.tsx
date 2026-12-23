import {Avatar, AvatarProps} from '@workday/canvas-kit-headless-react/avatar';
import {createSubcomponent} from '@workday/canvas-kit-headless-react/common';

import {usePillModel} from './usePillModel';

export interface PillAvatarProps extends AvatarProps {}

/**
 * The avatar of a `Pill`. It's decorative because the pill's label names it. `as` replaces the
 * avatar component, which defaults to the headless {@link Avatar}.
 */
export const PillAvatar = createSubcomponent(Avatar)({
  modelHook: usePillModel,
})<PillAvatarProps>((elemProps, Element) => {
  return <Element isDecorative {...elemProps} />;
});
