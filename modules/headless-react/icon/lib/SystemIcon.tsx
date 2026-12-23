import {createComponent} from '@workday/canvas-kit-headless-react/common';
import {CanvasIconTypes} from '@workday/canvas-system-icons-web';

import {Svg, SvgIcon, SvgProps} from './Svg';

/**
 * A system icon object, such as an icon from `@workday/canvas-system-icons-web`.
 */
export interface SystemIconSource extends SvgIcon {
  type: `${CanvasIconTypes.System}`;
}

export interface SystemIconProps extends Omit<SvgProps, 'src' | 'type'> {
  /**
   * The icon to display from `@workday/canvas-system-icons-web`. Its `svg` string is inserted as
   * HTML and isn't sanitized, so never pass user content.
   */
  icon: SystemIconSource;
}

/**
 * Renders a system icon from `@workday/canvas-system-icons-web` with no styles. Set its size and
 * color with your own CSS, for example on `.wd-icon .wd-icon-fill` and `.wd-icon .wd-icon-accent`.
 */
export const SystemIcon = createComponent('span')({
  displayName: 'SystemIcon',
  Component: ({icon, ...elemProps}: SystemIconProps, ref, Element) => {
    return <Svg {...elemProps} as={Element} src={icon} type={CanvasIconTypes.System} ref={ref} />;
  },
});
