import * as React from 'react';

export interface UseAvatarConfig {
  /**
   * The alt text of the image. It's also used for the initials.
   */
  name: string;
  /**
   * The URL of the user's photo.
   */
  url?: string;
  /**
   * If true, hides the image and initials from assistive technology.
   */
  isDecorative?: boolean;
}

/**
 * Tracks whether an avatar's image has loaded and returns what the avatar should render:
 * `imageProps` when there's a `url`, and `nameProps` when there's a `name` and no loaded image.
 */
export const useAvatar = ({name, url, isDecorative}: UseAvatarConfig) => {
  const [imageLoaded, setImageLoaded] = React.useState(false);

  const onLoad = () => {
    if (!imageLoaded) {
      setImageLoaded(true);
    }
  };

  return {
    imageLoaded,
    imageProps: url
      ? {src: url, alt: isDecorative ? undefined : name, 'aria-hidden': isDecorative, onLoad}
      : undefined,
    nameProps: name && (!url || !imageLoaded) ? {name, 'aria-hidden': isDecorative} : undefined,
  };
};
