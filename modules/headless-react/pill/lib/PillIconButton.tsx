import {createElemPropsHook, createSubcomponent} from '@workday/canvas-kit-headless-react/common';
import {SystemIcon, SystemIconSource} from '@workday/canvas-kit-headless-react/icon';
import {xSmallIcon} from '@workday/canvas-system-icons-web';

import {usePillModel} from './usePillModel';

/**
 * Disables the button with the model and names it from its icon and the pill's label, so it reads
 * as "Remove, label".
 */
export const usePillIconButton = createElemPropsHook(usePillModel)(({state}) => {
  return {
    disabled: state.disabled,
    'aria-labelledby': `removable-${state.id} label-${state.id}`,
  };
});

/**
 * The props of the icon inside `Pill.IconButton`. The icon carries the button's `aria-label`, and
 * `aria-labelledby` on the button reads it by `id`.
 */
export const getPillIconButtonIconProps = <TIcon extends SystemIconSource>(
  model: ReturnType<typeof usePillModel>,
  {'aria-label': ariaLabel = '', icon}: {'aria-label'?: string; icon?: TIcon}
) => ({
  'aria-label': ariaLabel,
  id: `removable-${model.state.id}`,
  icon: icon || xSmallIcon,
  'aria-hidden': true, // This works for Chrome but not needed in Safari
  role: 'img',
});

export interface PillIconButtonProps {
  /**
   * The aria label for the removable icon. You must provide a valid string to represent the action.
   */
  'aria-label'?: string;
  /**
   * The icon inside the button.
   * @default xSmallIcon
   */
  icon?: SystemIconSource;
}

// Public styling API. Renaming a value is a breaking change.
const parts = {
  icon: 'pill-icon-button-icon',
} as const;

/**
 * The button that removes a `removable` pill. Its icon is `data-part="pill-icon-button-icon"`.
 */
export const PillIconButton = createSubcomponent('button')({
  modelHook: usePillModel,
  elemPropsHook: usePillIconButton,
})<PillIconButtonProps>(
  ({icon, children, 'aria-label': ariaLabel, ...elemProps}, Element, model) => {
    return (
      <Element {...elemProps}>
        <SystemIcon
          data-part={parts.icon}
          {...getPillIconButtonIconProps(model, {'aria-label': ariaLabel, icon})}
        />
      </Element>
    );
  }
);
