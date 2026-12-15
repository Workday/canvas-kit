import {cornerShapeStencil, createComponent} from '@workday/canvas-kit-react/common';
import {SystemIcon, SystemIconProps, systemIconStencil} from '@workday/canvas-kit-react/icon';
import {CSProps, createStencil, cssVar, handleCsProp} from '@workday/canvas-kit-styling';
import {base, system} from '@workday/canvas-tokens-web';

/**
 * The size of a `IconContainer` tile in `px`. The icon glyph is always half the tile size
 * and the corner radius is always a quarter of it.
 *
 * * `40` — 40px tile, 20px icon, 10px radius
 * * `48` — 48px tile, 24px icon, 12px radius
 * * `56` — 56px tile, 28px icon, 14px radius
 * * `64` — 64px tile, 32px icon, 16px radius
 * * `72` — 72px tile, 36px icon, 18px radius
 */
export type IconContainerSize = 40 | 48 | 56 | 64 | 72;

/**
 * The color treatment of a `IconContainer`. Each variant pairs a translucent tile fill with
 * a strong icon color.
 */
export type IconContainerVariant =
  | 'default'
  | 'blue'
  | 'indigo'
  | 'purple'
  | 'magenta'
  | 'red'
  | 'coral'
  | 'orange'
  | 'amber'
  | 'green'
  | 'teal'
  | 'azure';

export interface IconContainerProps extends CSProps {
  /**
   * The icon to display from `@workday/canvas-system-icons-web`.
   */
  icon: SystemIconProps['icon'];
  /**
   * The size of the tile in `px`. The icon and corner radius scale with the tile.
   * @default 40
   */
  size?: IconContainerSize;
  /**
   * The color treatment of the tile fill and the icon.
   * @default 'default'
   */
  variant?: IconContainerVariant;
}

/**
 * Tile for a system icon. Owns the tile size, corner radius, icon glyph size, and the paired tile
 * fill / icon color of each `variant`.
 *
 * Dark mode follows the Sana Canvas theme. Inside a `data-color-mode="dark"` ancestor each variant
 * swaps to its dark pair. The `dark-*` palette steps exist only as CSS variables in
 * `@workday/canvas-tokens-web/css/sana/_variables-dark.css` (no JS exports), so they are referenced
 * by name and fall back to the light pair if that file is not loaded.
 *
 * Every dimension is a 1:4 / 1:2 ratio of the tile: radius = tile / 4 and icon = tile / 2. The
 * `48` tile uses `system.shape.lg` because that is the token the design binds to.
 */
export const iconContainerStencil = createStencil({
  extends: cornerShapeStencil,
  vars: {
    bgColor: '',
    iconColor: '',
    darkBgColor: '',
    darkIconColor: '',
  },
  base: ({bgColor, iconColor, darkBgColor, darkIconColor}) => ({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    verticalAlign: 'middle',
    padding: 0,
    backgroundColor: bgColor,
    color: iconColor,
    [systemIconStencil.vars.color]: cssVar(iconColor, system.color.fg.default),
    '[data-color-mode="dark"] &': {
      backgroundColor: darkBgColor,
      [systemIconStencil.vars.color]: cssVar(darkIconColor, iconColor),
    },
  }),
  modifiers: {
    size: {
      '40': {
        width: base.size500,
        height: base.size500,
        [cornerShapeStencil.vars.shape]: base.size125,
        [systemIconStencil.vars.size]: base.size250,
      },
      '48': {
        width: base.size600,
        height: base.size600,
        [cornerShapeStencil.vars.shape]: system.shape.lg,
        [systemIconStencil.vars.size]: base.size300,
      },
      '56': {
        width: base.size700,
        height: base.size700,
        [cornerShapeStencil.vars.shape]: base.size175,
        [systemIconStencil.vars.size]: base.size350,
      },
      '64': {
        width: base.size800,
        height: base.size800,
        [cornerShapeStencil.vars.shape]: base.size200,
        [systemIconStencil.vars.size]: base.size400,
      },
      '72': {
        width: base.size900,
        height: base.size900,
        [cornerShapeStencil.vars.shape]: base.size225,
        [systemIconStencil.vars.size]: base.size450,
      },
    },
    variant: {
      default: ({bgColor, darkBgColor}) => ({
        [bgColor]: base.slateA100,
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkBgColor]: cssVar('--cnvs-base-palette-dark-slate-a150', base.slateA100),
      }),
      blue: ({bgColor, iconColor, darkBgColor, darkIconColor}) => ({
        [bgColor]: base.blueA50,
        [iconColor]: base.blue800,
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkBgColor]: cssVar('--cnvs-base-palette-dark-blue-a100', base.blueA50),
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkIconColor]: cssVar('--cnvs-base-palette-dark-blue-600', base.blue800),
      }),
      indigo: ({bgColor, iconColor, darkBgColor, darkIconColor}) => ({
        [bgColor]: base.indigoA50,
        [iconColor]: base.indigo800,
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkBgColor]: cssVar('--cnvs-base-palette-dark-indigo-a50', base.indigoA50),
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkIconColor]: cssVar('--cnvs-base-palette-dark-indigo-600', base.indigo800),
      }),
      purple: ({bgColor, iconColor, darkBgColor, darkIconColor}) => ({
        [bgColor]: base.purpleA50,
        [iconColor]: base.purple800,
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkBgColor]: cssVar('--cnvs-base-palette-purple-a100', base.purpleA50),
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkIconColor]: cssVar('--cnvs-base-palette-dark-purple-600', base.purple800),
      }),
      magenta: ({bgColor, iconColor, darkBgColor, darkIconColor}) => ({
        [bgColor]: base.magentaA50,
        [iconColor]: base.magenta800,
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkBgColor]: cssVar('--cnvs-base-palette-magenta-a100', base.magentaA50),
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkIconColor]: cssVar('--cnvs-base-palette-dark-magenta-600', base.magenta800),
      }),
      red: ({bgColor, iconColor, darkBgColor, darkIconColor}) => ({
        [bgColor]: base.redA50,
        [iconColor]: base.red800,
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkBgColor]: cssVar('--cnvs-base-palette-red-a100', base.redA50),
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkIconColor]: cssVar('--cnvs-base-palette-dark-red-600', base.red800),
      }),
      coral: ({bgColor, iconColor, darkBgColor, darkIconColor}) => ({
        [bgColor]: base.coralA50,
        [iconColor]: base.coral800,
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkBgColor]: cssVar('--cnvs-base-palette-coral-a100', base.coralA50),
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkIconColor]: cssVar('--cnvs-base-palette-dark-coral-600', base.coral800),
      }),
      orange: ({bgColor, iconColor, darkBgColor, darkIconColor}) => ({
        [bgColor]: base.orangeA50,
        [iconColor]: base.orange800,
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkBgColor]: cssVar('--cnvs-base-palette-orange-a50', base.orangeA50),
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkIconColor]: cssVar('--cnvs-base-palette-dark-orange-600', base.orange800),
      }),
      amber: ({bgColor, iconColor, darkBgColor, darkIconColor}) => ({
        [bgColor]: base.amberA50,
        [iconColor]: base.amber800,
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkBgColor]: cssVar('--cnvs-base-palette-amber-a25', base.amberA50),
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkIconColor]: cssVar('--cnvs-base-palette-dark-amber-600', base.amber800),
      }),
      green: ({bgColor, iconColor, darkBgColor, darkIconColor}) => ({
        [bgColor]: base.greenA50,
        [iconColor]: base.green800,
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkBgColor]: cssVar('--cnvs-base-palette-dark-green-a100', base.greenA50),
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkIconColor]: cssVar('--cnvs-base-palette-dark-green-700', base.green800),
      }),
      teal: ({bgColor, iconColor, darkBgColor, darkIconColor}) => ({
        [bgColor]: base.tealA50,
        [iconColor]: base.teal800,
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkBgColor]: cssVar('--cnvs-base-palette-dark-teal-a100', base.tealA50),
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkIconColor]: cssVar('--cnvs-base-palette-dark-teal-700', base.teal800),
      }),
      azure: ({bgColor, iconColor, darkBgColor, darkIconColor}) => ({
        [bgColor]: base.azureA50,
        [iconColor]: base.azure800,
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkBgColor]: cssVar('--cnvs-base-palette-dark-azure-a100', base.azureA50),
        // TODO: Replace with appropriate dark mode variable when using v5 tokens
        [darkIconColor]: cssVar('--cnvs-base-palette-dark-azure-600', base.azure800),
      }),
    },
  },
  defaultModifiers: {
    size: '40',
    variant: 'default',
  },
});

/**
 * `IconContainer` renders a system icon inside a rounded, tinted tile. `size` sets the tile,
 * icon, and corner radius together. `variant` sets the tile fill and icon color as a pair so
 * foreground and background always keep their contrast.
 *
 * ```tsx
 * <IconContainer icon={calendarDaysIcon} size={48} variant="blue" />
 * ```
 */
export const IconContainer = createComponent('span')({
  displayName: 'IconContainer',
  Component: (
    {icon, size = 40, variant = 'default', ...elemProps}: IconContainerProps,
    ref,
    Element
  ) => {
    return (
      <Element
        ref={ref}
        {...handleCsProp(elemProps, iconContainerStencil({size: `${size}`, variant}))}
      >
        <SystemIcon icon={icon} />
      </Element>
    );
  },
});
