import {IconContainer, IconContainerVariant} from '@workday/canvas-kit-labs-react/icon-container';
import {createStyles} from '@workday/canvas-kit-styling';
import {calendarDaysIcon} from '@workday/canvas-system-icons-web';
import {system} from '@workday/canvas-tokens-web';

const rowStyles = createStyles({
  display: 'flex',
  alignItems: 'center',
  gap: system.gap.sm,
  flexWrap: 'wrap',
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

export const Variants = () => (
  <div className={rowStyles}>
    {variants.map(variant => (
      <IconContainer key={variant} icon={calendarDaysIcon} variant={variant} />
    ))}
  </div>
);
