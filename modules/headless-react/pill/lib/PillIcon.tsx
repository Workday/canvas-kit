import {createSubcomponent} from '@workday/canvas-kit-headless-react/common';
import {
  SystemIcon,
  SystemIconProps,
  SystemIconSource,
} from '@workday/canvas-kit-headless-react/icon';
import {plusIcon} from '@workday/canvas-system-icons-web';

import {usePillModel} from './usePillModel';

export interface PillIconProps extends Omit<SystemIconProps, 'icon'> {
  /**
   * The icon to show before the label.
   * @default plusIcon
   */
  icon?: SystemIconSource;
}

/**
 * The leading icon of a `Pill`. It has the role `img`, so give it an `aria-label`. `as` replaces the
 * icon component, which defaults to the headless {@link SystemIcon}.
 */
export const PillIcon = createSubcomponent(SystemIcon)({
  modelHook: usePillModel,
})<PillIconProps>(({icon, ...elemProps}, Element) => {
  return <Element role="img" icon={icon || plusIcon} {...elemProps} />;
});
