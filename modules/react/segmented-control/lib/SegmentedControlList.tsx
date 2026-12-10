import * as React from 'react';

import {useListRenderItems} from '@workday/canvas-kit-react/collection';
import {createSubcomponent} from '@workday/canvas-kit-react/common';
import {CSProps, createStencil, handleCsProp} from '@workday/canvas-kit-styling';
import {base, system} from '@workday/canvas-tokens-web';

import {useSegmentedControlModel} from './hooks/useSegmentedControlModel';

export interface SegmentedControlListProps<T = any> extends CSProps {
  /**
   * The accessible name of the group of segmented control items.
   */
  'aria-label': string;
  /**
   * The `SegmentedControl.Item` children, or a render function called for each item in the model.
   */
  children: ((item: T) => React.ReactNode) | React.ReactNode;
}

export const segmentedControlListStencil = createStencil({
  vars: {
    items: '',
  },
  base: {
    display: 'inline-grid',
    backgroundColor: system.color.surface.alt.default,
    border: `0 solid ${system.color.border.transparent}`,
    borderRadius: system.shape.full,
    padding: system.padding.xxs,
    gridGap: system.gap.xs,
  },
  modifiers: {
    size: {
      large: {
        padding: system.padding.xxs,
      },
      medium: {
        padding: base.size25,
      },
      small: {
        padding: base.size25,
        gap: base.size25,
      },
    },
    orientation: {
      vertical: ({items}) => ({
        gridTemplateRows: `repeat(${items}, 1fr)`,
      }),
      horizontal: ({items}) => ({
        gridTemplateColumns: `repeat(${items}, 1fr)`,
      }),
    },
  },
});

export const SegmentedControlList = createSubcomponent('div')({
  displayName: 'SegmentedControl.List',
  modelHook: useSegmentedControlModel,
})<SegmentedControlListProps>(({children, ...elemProps}, Element, model) => {
  return (
    <Element
      role="group"
      {...handleCsProp(
        elemProps,
        segmentedControlListStencil({
          items: `${model.state.items.length}`,
          orientation: model.state.orientation,
          size: model.state.size,
        })
      )}
    >
      {useListRenderItems(model, children)}
    </Element>
  );
});
