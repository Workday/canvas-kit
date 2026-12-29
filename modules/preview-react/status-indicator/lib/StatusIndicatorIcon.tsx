import {StatusIndicatorIcon as HeadlessStatusIndicatorIcon} from '@workday/canvas-kit-headless-react/status-indicator';
import {createComponent} from '@workday/canvas-kit-react/common';
import {SystemIcon, SystemIconProps} from '@workday/canvas-kit-react/icon';

export interface StatusIndicatorIconProps extends SystemIconProps {}

export const StatusIndicatorIcon = createComponent('span')({
  displayName: 'StatusIndicatorIcon',
  Component: (elemProps: SystemIconProps, ref, Element) => {
    return (
      <HeadlessStatusIndicatorIcon as={SystemIcon.as(Element)} ref={ref} size="xs" {...elemProps} />
    );
  },
});
