import {createComponent} from '@workday/canvas-kit-headless-react/common';

import {getInitialsFromName} from './getInitialsFromName';

export interface AvatarNameProps {
  /**
   * The name to take the initials from: the first letter of the first name and the first letter of
   * the last name.
   */
  name: string;
  /**
   * If you want full control over the initials, use `preferredInitials` instead.
   */
  preferredInitials?: string;
}

/**
 * The initials of an `Avatar`, as a `span` with no styles.
 */
export const AvatarName = createComponent('span')({
  displayName: 'AvatarName',
  Component: ({name, preferredInitials, ...elemProps}: AvatarNameProps, ref, Element) => {
    return (
      <Element ref={ref} {...elemProps}>
        {preferredInitials || getInitialsFromName(name)}
      </Element>
    );
  },
});
