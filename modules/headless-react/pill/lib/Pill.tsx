import * as React from 'react';

import {createContainer} from '@workday/canvas-kit-headless-react/common';

import {PillAvatar} from './PillAvatar';
import {PillCount} from './PillCount';
import {PillIcon} from './PillIcon';
import {PillIconButton} from './PillIconButton';
import {PillLabel} from './PillLabel';
import {usePillModel} from './usePillModel';

export interface PillProps {
  /**
   * Defines which element the pill renders. Without a `variant`, it's an interactive `button`.
   * `readOnly` and `removable` pills render a `span`.
   */
  variant?: 'readOnly' | 'removable';
  children?: React.ReactNode;
}

/**
 * A pill with no styles. By default it's a `button`, which the model's `disabled` disables. A
 * `readOnly` pill is a `span` with the model's `id`. A `removable` pill is a `span` that holds a
 * `Pill.IconButton`, which is the focus target. Disabled `readOnly` and `removable` pills have
 * `data-disabled`.
 */
export const Pill = createContainer('button')({
  displayName: 'Pill',
  modelHook: usePillModel,
  subComponents: {
    /**
     * A decorative headless {@link Avatar}.
     */
    Avatar: PillAvatar,
    /**
     * A `span` that holds a count.
     */
    Count: PillCount,
    /**
     * A headless {@link SystemIcon} with the role `img`. The icon defaults to `plusIcon`. You must
     * provide an `aria-label`.
     */
    Icon: PillIcon,
    /**
     * The button that removes a `removable` pill. It renders `xSmallIcon` by default.
     */
    IconButton: PillIconButton,
    /**
     * A `span` with the id `label-${model.state.id}`.
     */
    Label: PillLabel,
  },
})<PillProps>(({variant, ...elemProps}, Element, model) => {
  if (variant === 'readOnly' || variant === 'removable') {
    const Container: React.ElementType = Element === 'button' ? 'span' : Element;

    return (
      <Container
        id={variant === 'readOnly' ? model.state.id : undefined}
        // A `span` has no `disabled` attribute to style
        data-disabled={model.state.disabled ? '' : undefined}
        {...elemProps}
      />
    );
  }

  return <Element disabled={model.state.disabled} {...elemProps} />;
});
