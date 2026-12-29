import {createComponent} from '@workday/canvas-kit-headless-react/common';
import {SystemIcon, SystemIconProps} from '@workday/canvas-kit-headless-react/icon';

export interface StatusIndicatorIconProps extends SystemIconProps {}

/**
 * The icon of a `StatusIndicator`. It renders nothing when `icon` isn't set. `as` replaces the
 * icon component, which defaults to the headless {@link SystemIcon}.
 */
export const StatusIndicatorIcon = createComponent(SystemIcon)({
  displayName: 'StatusIndicatorIcon',
  Component: ({icon, ...elemProps}: StatusIndicatorIconProps, ref, Element) => {
    if (!icon?.type) {
      return null;
    }

    return <Element ref={ref} icon={icon} {...elemProps} />;
  },
});

/**
 * The text of a `StatusIndicator`, as a `span` with no styles.
 */
export const StatusIndicatorLabel = createComponent('span')({
  displayName: 'StatusIndicator.Label',
  Component: (elemProps: {}, ref, Element) => {
    return <Element ref={ref} {...elemProps} />;
  },
});

/**
 * A `div` that groups a status icon and label, with no styles.
 */
export const StatusIndicator = createComponent('div')({
  displayName: 'StatusIndicator',
  subComponents: {
    Label: StatusIndicatorLabel,
    Icon: StatusIndicatorIcon,
  },
  Component: (elemProps: {}, ref, Element) => {
    return <Element ref={ref} {...elemProps} />;
  },
});
