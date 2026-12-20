import {IconContainer, IconContainerVariant} from '@workday/canvas-kit-labs-react/icon-container';
import {createStyles} from '@workday/canvas-kit-styling';
import {calendarDaysIcon} from '@workday/canvas-system-icons-web';
import {system} from '@workday/canvas-tokens-web';

const surfaceStyles = createStyles({
  display: 'flex',
  alignItems: 'center',
  gap: system.gap.sm,
  flexWrap: 'wrap',
  backgroundColor: system.color.surface.default,
  padding: system.padding.xl,
});

const variants: IconContainerVariant[] = [
  'default',
  'blue',
  'indigo',
  'purple',
  'magenta',
  'red',
  'coral',
  'orange',
  'amber',
  'green',
  'teal',
  'azure',
];

export const Dark = () => (
  <div className={surfaceStyles} data-color-mode="dark">
    {variants.map(variant => (
      <IconContainer key={variant} icon={calendarDaysIcon} variant={variant} />
    ))}
  </div>
);
