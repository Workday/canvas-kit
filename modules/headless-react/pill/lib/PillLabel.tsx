import {createElemPropsHook, createSubcomponent} from '@workday/canvas-kit-headless-react/common';

import {usePillModel} from './usePillModel';

/**
 * Gives the label the id that `Pill.IconButton` is labelled by.
 */
export const usePillLabel = createElemPropsHook(usePillModel)(({state}) => {
  return {id: `label-${state.id}`};
});

/**
 * The text of a `Pill`, as a `span` with no styles.
 */
export const PillLabel = createSubcomponent('span')({
  modelHook: usePillModel,
  elemPropsHook: usePillLabel,
})((elemProps, Element) => {
  return <Element {...elemProps} />;
});
