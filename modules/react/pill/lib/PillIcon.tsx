import {Pill as HeadlessPill, usePillModel} from '@workday/canvas-kit-headless-react/pill';
import {createSubcomponent} from '@workday/canvas-kit-react/common';
import {SystemIcon, SystemIconProps, systemIconStencil} from '@workday/canvas-kit-react/icon';
import {mergeStyles} from '@workday/canvas-kit-react/layout';
import {calc, createStencil} from '@workday/canvas-kit-styling';
import {CanvasSystemIcon} from '@workday/canvas-system-icons-web';
import {component, system} from '@workday/canvas-tokens-web';

export interface PillIconProps extends Partial<SystemIconProps> {}

export const pillIconStencil = createStencil({
  extends: systemIconStencil,
  base: {
    marginInlineStart: calc.negate(system.legacy.gap.xs),
    [systemIconStencil.vars.size]: component.legacy.systemIcon.size.xs,
    flex: '0 0 auto',
  },
});

export const PillIcon = createSubcomponent('span')({
  modelHook: usePillModel,
})<PillIconProps>(({icon, ...elemProps}, Element, model) => {
  return (
    <HeadlessPill.Icon
      as={SystemIcon.as(Element)}
      model={model}
      icon={icon as CanvasSystemIcon | undefined}
      {...mergeStyles(elemProps, pillIconStencil())}
    />
  );
});
