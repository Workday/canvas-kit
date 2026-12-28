import * as React from 'react';

import {PopupPopper} from '@workday/canvas-kit-headless-react/popup';
import {createContainer} from '@workday/canvas-kit-react/common';

import {PopupBody} from './PopupBody';
import {PopupButtonGroup} from './PopupButtonGroup';
import {PopupCard} from './PopupCard';
import {PopupCloseButton} from './PopupCloseButton';
import {PopupCloseIcon} from './PopupCloseIcon';
import {PopupHeading} from './PopupHeading';
import {PopupTarget} from './PopupTarget';
import {usePopupModel} from './hooks';

export interface PopupProps {
  /**
   * The contents of the Popup. Can be `Popup` children or any valid elements.
   */
  children: React.ReactNode;
}

/**
 * This component is a container component that has no semantic element. It provides a React Context
 * model for all Popup subcomponents. A `model` can be manually passed to subcomponents to override
 * the model context.
 *
 * ```tsx
 * // using Popup
 * <Popup model={model}>
 *   <Popup.Target /> // no model here
 * </Popup>
 *
 * // using models on subcomponents
 * <>
 *   <Popup.Target model={model} />
 * </>
 * ```
 */
export const Popup = createContainer()({
  displayName: 'Popup',
  modelHook: usePopupModel,
  subComponents: {
    /**
     * A `Popup.Target` is any element that is meant to show the Popup. The default component
     * rendered by this component is a {@link SecondaryButton} element. You can override this by
     * passing the desired component via `as`. Many examples above use `as={DeleteButton}`. If you
     * want to render a {@link TertiaryButton} instead, use `as={TertiaryButton}`. The behavior hook
     * used is called {@link usePopupTarget}.
     *
     * ```tsx
     * const model = usePopupModel();
     *
     * // using this component
     * <Popup.Target>Show Popup</Popup.Target>
     *
     * // using props instead
     * const popupTargetButtonProps = usePopupTarget(model);
     * <SecondaryButton {...popupTargetButtonProps}>Show Popup</SecondaryButton>
     * ```
     *
     * `Popup.Target` doesn't provide any styling by default. All styling comes from the default
     * component used, which is {@link SecondaryButton}. If you don't want any styling, you can do
     * the following:
     *
     * ```tsx
     * <Popup.Target as="button">Open</Popup.Target>
     * ```
     *
     * To add your own styling, you could either add a `css` prop, or make a styled button and pass
     * that styled component via the `as` prop.
     */
    Target: PopupTarget,
    /**
     * A `Popup.Popper` is a {@link Popper} component that is hooked up to the {@link PopupModel}
     * automatically. The behavior hook used is called {@link usePopupPopper}.
     *
     * > **Note:** `Popup.Popper` renders any children to a `div` element created by the
     * > {@link PopupStack}. This element is not controlled by React, so any extra element props
     * > will _not_ be forwarded. The `ref` will point to the `div` element created by the
     * > `PopupStack`, however. If you wish to add extra props to an element, add them to the
     * > {@link PopupCard Popup.Card} instead.
     */
    Popper: PopupPopper,
    /**
     * A `Popup.Card` is a wrapper around the {@link Card} component, but hooked up to a
     * {@link PopupModel}. By default, this element has a `role=dialog` and an `aria-labelledby`.
     * The behavior hook used is called {@link usePopupCard}.
     */
    Card: PopupCard,
    /**
     * A `Popup.CloseIcon` is an icon button that is the `X` in the top of a popup. It will hide a
     * popup when clicked. The behavior hook used is called {@link usePopupCloseButton}.
     */
    CloseIcon: PopupCloseIcon,
    /**
     * A `Popup.Heading` renders a heading element styled with {@link cardHeadingStencil}
     * (with popup-specific padding and type level values). It connects the heading to a
     * {@link PopupModel}. It adds an `id` that matches the `aria-labelledby` applied to the
     * `Popup.Card` element for accessibility. The behavior hook used is called
     * {@link usePopupHeading}.
     */
    Heading: PopupHeading,
    /**
     * A `Popup.Body` is a thin wrapper around {@link CardBody Card.Body} and doesn't actually take
     * a model. It adds `body` styling and nothing else.
     */
    Body: PopupBody,
    /**
     * A `Popup.CloseButton` is a button that will hide a popup. By default, this is a
     * {@link SecondaryButton} component, but `as` can be used to render any button element (i.e
     * {@link DeleteButton} or {@link PrimaryButton}). The behavior hook used is called
     * {@link usePopupCloseButton}.
     */
    CloseButton: PopupCloseButton,
    /**
     * A `Popup.ButtonGroup` component styled with {@link popupButtonGroupStencil}. It is used to
     * visually group buttons within a popup and can place buttons at the start, center, or end of the
     * container.
     */
    ButtonGroup: PopupButtonGroup,
  },
})<PopupProps>(({children}: PopupProps) => {
  return <>{children}</>;
});
