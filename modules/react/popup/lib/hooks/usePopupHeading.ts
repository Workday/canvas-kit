import {usePopupModel} from '@workday/canvas-kit-headless-react/popup';
import {createElemPropsHook} from '@workday/canvas-kit-react/common';

/**
 * Adds the necessary props to the {@link PopupHeading Popup.Heading} subcomponent.
 */
export const usePopupHeading = createElemPropsHook(usePopupModel)(({state}) => {
  return {
    id: state.id,
  };
});
