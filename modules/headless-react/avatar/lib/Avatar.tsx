import {createComponent} from '@workday/canvas-kit-headless-react/common';

import {AvatarImage} from './AvatarImage';
import {AvatarName, AvatarNameProps} from './AvatarName';
import {useAvatar} from './useAvatar';

export interface AvatarProps extends AvatarNameProps {
  /**
   * The URL of the user's photo.
   */
  url?: string;
  /**
   * If true, hides the image and fallback initials from assistive technology. This is useful when
   * the Avatar is purely decorative and is rendered next to a name or text.
   * @default false
   */
  isDecorative?: boolean;
}

/**
 * A `div` that shows a user's photo, or their initials until the photo has loaded, with no styles.
 * The image is `data-part="avatar-image"` and the initials are `data-part="avatar-name"`. Both are
 * rendered while the image is loading or if it fails to load. The `div` has `data-loaded` once the
 * image has loaded.
 */
export const Avatar = createComponent('div')({
  displayName: 'Avatar',
  Component: (
    {url, name, preferredInitials, isDecorative, ...elemProps}: AvatarProps,
    ref,
    Element
  ) => {
    const {imageLoaded, imageProps, nameProps} = useAvatar({name, url, isDecorative});

    return (
      <Element ref={ref} data-loaded={imageLoaded ? '' : undefined} {...elemProps}>
        {imageProps && <AvatarImage data-part="avatar-image" {...imageProps} />}
        {nameProps && (
          <AvatarName
            data-part="avatar-name"
            preferredInitials={preferredInitials}
            {...nameProps}
          />
        )}
      </Element>
    );
  },
});
