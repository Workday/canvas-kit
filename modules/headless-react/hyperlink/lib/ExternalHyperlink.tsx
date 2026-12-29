import * as React from 'react';

import {createComponent} from '@workday/canvas-kit-headless-react/common';
import {SystemIcon} from '@workday/canvas-kit-headless-react/icon';
import {externalLinkIcon} from '@workday/canvas-system-icons-web';

export interface ExternalHyperlinkProps {
  /**
   * Informs a screen reader user the link will open in a new window. It is read after the link text.
   * This value will need to be translated.
   */
  iconLabel?: string;
  /**
   * The text of the link. It renders inside `[data-part="external-hyperlink-children"]`, before the
   * external link icon.
   */
  children?: React.ReactNode;
}

/**
 * The behavior of a link that opens in a new window. Spread `linkProps` on the `a`, before your own
 * props so they can override it, and `iconProps` on the element of the icon that follows the link
 * text.
 */
export const useExternalHyperlink = ({iconLabel}: Pick<ExternalHyperlinkProps, 'iconLabel'>) => ({
  linkProps: {target: '_blank', rel: 'noreferrer'},
  iconProps: {role: 'img', 'aria-label': iconLabel},
});

// Public styling API. Renaming a value is a breaking change.
const parts = {
  children: 'external-hyperlink-children',
  icon: 'external-hyperlink-icon',
} as const;

/**
 * An `a` element that opens in a new window, followed by the external link icon, with no styles or
 * classes. Style it with your own CSS through `className` and the state contract (`:hover`,
 * `:focus-visible`, `:visited`). Style its text and icon through
 * `[data-part="external-hyperlink-children"]` and `[data-part="external-hyperlink-icon"]`. Flip the
 * icon yourself for right-to-left languages.
 */
export const ExternalHyperlink = createComponent('a')({
  displayName: 'ExternalHyperlink',
  Component: ({children, iconLabel, ...elemProps}: ExternalHyperlinkProps, ref, Element) => {
    const {linkProps, iconProps} = useExternalHyperlink({iconLabel});

    return (
      <Element ref={ref} {...linkProps} {...elemProps}>
        <span data-part={parts.children}>{children}</span>
        <SystemIcon icon={externalLinkIcon} data-part={parts.icon} {...iconProps} />
      </Element>
    );
  },
});
