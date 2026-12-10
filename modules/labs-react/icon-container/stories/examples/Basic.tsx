import {createStyles} from '@workday/canvas-kit-styling';
import {calendarDaysIcon} from '@workday/canvas-system-icons-web';
import {system} from '@workday/canvas-tokens-web';

import {IconContainer, IconContainerSize, IconContainerVariant} from '../../lib/IconContainer';

const columnStyles = createStyles({
  display: 'flex',
  flexDirection: 'column',
  gap: system.gap.md,
});

const rowStyles = createStyles({
  display: 'flex',
  alignItems: 'center',
  gap: system.gap.sm,
  flexWrap: 'wrap',
});

const sizes: IconContainerSize[] = [40, 48, 56, 64, 72];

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

export const Sizes = () => (
  <div className={rowStyles}>
    {sizes.map(size => (
      <IconContainer key={size} icon={calendarDaysIcon} size={size} />
    ))}
  </div>
);

export const Variants = () => (
  <div className={rowStyles}>
    {variants.map(variant => (
      <IconContainer key={variant} icon={calendarDaysIcon} variant={variant} />
    ))}
  </div>
);

const darkSurfaceStyles = createStyles({
  backgroundColor: system.color.surface.default,
  padding: system.padding.xl,
});

/**
 * Dark mode comes from the Sana Canvas theme. Set `data-color-mode="dark"` on any ancestor (with
 * `data-theme="sana-canvas"` on the root) and import `css/sana/_variables-dark.css`.
 */
export const Dark = () => (
  <div className={darkSurfaceStyles} data-color-mode="dark">
    <Variants />
  </div>
);

/** Every size in every variant, matching the layout of the Figma component set. */
export const Matrix = () => (
  <div className={columnStyles}>
    {variants.map(variant => (
      <div className={rowStyles} key={variant}>
        {sizes.map(size => (
          <IconContainer key={size} icon={calendarDaysIcon} size={size} variant={variant} />
        ))}
      </div>
    ))}
  </div>
);
