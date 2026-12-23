import {AvatarName as HeadlessAvatarName} from '@workday/canvas-kit-headless-react/avatar';
import {createComponent} from '@workday/canvas-kit-react/common';
import {CSProps, createStencil, handleCsProp} from '@workday/canvas-kit-styling';

export interface AvatarNameProps extends CSProps {
  /**
   * The alt text of the Avatar image. This prop is also used for the initials. The first letter of the first name and the first letter of the second name are chosen for the initials.
   */
  name: string;
  /**
   * If you want full control over the initials, use `preferredInitials` instead.
   */
  preferredInitials?: string;
}

export const avatarNameStencil = createStencil({
  base: {
    textTransform: 'uppercase',
    cursor: 'default',
  },
});

export const AvatarName = createComponent('span')({
  displayName: 'AvatarName',
  Component: ({name, preferredInitials, ...elemProps}: AvatarNameProps, ref, Element) => {
    return (
      <HeadlessAvatarName
        as={Element}
        ref={ref}
        name={name}
        preferredInitials={preferredInitials}
        {...handleCsProp(elemProps, avatarNameStencil())}
      />
    );
  },
});
