import React from 'react';

import {createStencil} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

const testCellStencil = createStencil({
  base: {
    backgroundColor: system.color.bg.default,
    padding: system.padding.md,
    color: system.color.fg.default,
    borderRadius: system.shape.sm,
  },
  modifiers: {
    centerize: {
      true: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
    },
    // `dark` must be defined before `inverse` so the inverse background wins when both are set
    dark: {
      true: {},
    },
    variant: {
      inverse: {
        backgroundColor: system.color.surface.contrast.default,
      },
      alt: {
        backgroundColor: system.color.bg.alt.default,
      },
    },
  },
});

export interface TestCellContainerProps {
  children?: React.ReactNode;
  /**
   * Variant of the cell.
   * @default undefined
   */
  variant?: 'inverse' | 'alt';
  /**
   * Sets the cell to dark mode. Applies the dark default background.
   */
  darkMode?: boolean;
  /**
   * If true, the cell is a flex container that centers its children.
   * @default undefined
   */
  centerize?: boolean;
}

/**
 * Wrapper for a cell of a `ComponentStatesTable`. Handles the dark and inverse backgrounds and
 * optionally centers its children.
 */
export const TestCellContainer = ({
  children,
  variant,
  darkMode,
  centerize,
}: TestCellContainerProps) => (
  <div
    data-color-mode={darkMode ? 'dark' : undefined}
    {...testCellStencil({
      variant,
      dark: !!darkMode,
      centerize: !!centerize,
    })}
  >
    {children}
  </div>
);
