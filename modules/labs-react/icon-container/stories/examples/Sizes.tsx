import {IconContainer, IconContainerSize} from '@workday/canvas-kit-labs-react/icon-container';
import {createStyles} from '@workday/canvas-kit-styling';
import {calendarDaysIcon} from '@workday/canvas-system-icons-web';
import {system} from '@workday/canvas-tokens-web';

const rowStyles = createStyles({
  display: 'flex',
  alignItems: 'center',
  gap: system.gap.sm,
  flexWrap: 'wrap',
});

const sizes: IconContainerSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

export const Sizes = () => (
  <div className={rowStyles}>
    {sizes.map(size => (
      <IconContainer key={size} icon={calendarDaysIcon} size={size} />
    ))}
  </div>
);
