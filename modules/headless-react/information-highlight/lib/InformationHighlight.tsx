import * as React from 'react';

import {createContainer, createSubcomponent} from '@workday/canvas-kit-headless-react/common';
import {SystemIcon, SystemIconProps} from '@workday/canvas-kit-headless-react/icon';
import {
  exclamationCircleIcon,
  exclamationTriangleIcon,
  infoIcon,
  layersIcon,
} from '@workday/canvas-system-icons-web';

import {useInformationHighlightModel} from './hooks/useInformationHighlightModel';

export interface InformationHighlightIconProps extends Partial<SystemIconProps> {}

const defaultIcons = {
  default: layersIcon,
  informational: infoIcon,
  caution: exclamationTriangleIcon,
  critical: exclamationCircleIcon,
};

/**
 * The icon of an `InformationHighlight`. It defaults to the icon of the model's `variant`. `as`
 * replaces the icon component, which defaults to the headless {@link SystemIcon}.
 */
export const InformationHighlightIcon = createSubcomponent(SystemIcon)({
  displayName: 'Icon',
  modelHook: useInformationHighlightModel,
})(({icon, ...elemProps}: InformationHighlightIconProps, Element, model) => {
  return (
    <Element
      icon={icon ? icon : defaultIcons[model.state.variant]}
      data-part="information-highlight-icon"
      {...elemProps}
    />
  );
});

/**
 * The heading of an `InformationHighlight`, as an `h3`.
 */
export const InformationHighlightHeading = createSubcomponent('h3')({
  displayName: 'Heading',
  modelHook: useInformationHighlightModel,
})((elemProps: {}, Element) => {
  return <Element data-part="information-highlight-heading" {...elemProps} />;
});

/**
 * The body text of an `InformationHighlight`, as a `div`.
 */
export const InformationHighlightBody = createSubcomponent('div')({
  displayName: 'Body',
  modelHook: useInformationHighlightModel,
})((elemProps: {}, Element) => {
  return <Element data-part="information-highlight-body" {...elemProps} />;
});

/**
 * The link of an `InformationHighlight`, as an `a`.
 */
export const InformationHighlightLink = createSubcomponent('a')({
  displayName: 'Link',
  modelHook: useInformationHighlightModel,
})((elemProps: {}, Element) => {
  return <Element data-part="information-highlight-link" {...elemProps} />;
});

export interface InformationHighlightProps {
  children?: React.ReactNode;
}

/**
 * A `section` that holds an icon, heading, body and link, with no styles. Its model holds the
 * `variant`, `emphasis` and `actionPlacement` your styles can read.
 */
export const InformationHighlight = createContainer('section')({
  displayName: 'InformationHighlight',
  modelHook: useInformationHighlightModel,
  subComponents: {
    Icon: InformationHighlightIcon,
    Heading: InformationHighlightHeading,
    Body: InformationHighlightBody,
    Link: InformationHighlightLink,
  },
})(({children, ...elemProps}: InformationHighlightProps, Element) => {
  return <Element {...elemProps}>{children}</Element>;
});
