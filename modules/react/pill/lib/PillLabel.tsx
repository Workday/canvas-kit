import {Pill as HeadlessPill, usePillModel} from '@workday/canvas-kit-headless-react/pill';
import {createSubcomponent} from '@workday/canvas-kit-react/common';
import {BoxProps, mergeStyles} from '@workday/canvas-kit-react/layout';
import {OverflowTooltip, OverflowTooltipProps} from '@workday/canvas-kit-react/tooltip';
import {createStencil} from '@workday/canvas-kit-styling';

export interface PillLabelProps extends BoxProps {
  tooltipProps?: Omit<OverflowTooltipProps, 'children'>;
}

export const pillLabelStencil = createStencil({
  base: {
    flexShrink: 1,
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
    overflow: 'hidden',
  },
});

export const PillLabel = createSubcomponent('span')({
  modelHook: usePillModel,
})<PillLabelProps>(({tooltipProps, children, ...elemProps}, Element, model) => {
  return (
    <OverflowTooltip {...tooltipProps}>
      <HeadlessPill.Label
        as={Element}
        model={model}
        {...mergeStyles(elemProps, pillLabelStencil())}
      >
        {children}
      </HeadlessPill.Label>
    </OverflowTooltip>
  );
});
