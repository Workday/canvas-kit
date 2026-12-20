import * as React from 'react';

import {SecondaryButton, buttonStencil} from '@workday/canvas-kit-react/button';
import {Card} from '@workday/canvas-kit-react/card';
import {Placement, Popper} from '@workday/canvas-kit-react/popup';
import {StaticStates} from '@workday/canvas-kit-react/testing';
import {OverflowTooltip, Tooltip, TooltipContainer} from '@workday/canvas-kit-react/tooltip';
import {createStyles} from '@workday/canvas-kit-styling';
import {resetIcon} from '@workday/canvas-system-icons-web';
import {system} from '@workday/canvas-tokens-web';

import {TestCellContainer} from '../../../../utils/storybook';

export default {
  title: 'Testing/Popups/Tooltip',
  component: Tooltip,
};

const styles = createStyles({
  background: system.color.bg.alt.default,
  padding: system.padding.md,
});

export const NonInteractive = {
  render: () => {
    return (
      <Tooltip title="Test">
        <span data-testid="non-interactive">Non-interactive Tooltip</span>
      </Tooltip>
    );
  },
};

export const AltTooltip = {
  render: () => {
    return (
      <div className={styles}>
        <Tooltip title="Test" variant="alt">
          <span>Alt Tooltip</span>
        </Tooltip>
      </div>
    );
  },
};

export const Overflow = {
  render: () => {
    return (
      <OverflowTooltip>
        <SecondaryButton data-testid="overflow-tooltip" icon={resetIcon} style={{maxWidth: 200}}>
          Super Mega Ultra Long Content With Max Width On The Button with Icon
        </SecondaryButton>
      </OverflowTooltip>
    );
  },
};

const PlacementsTest = ({darkMode}: {darkMode?: boolean}) => {
  const ref = React.useRef<HTMLDivElement>(null);

  const placements: Placement[] = [
    'top-start',
    'top',
    'top-end',
    'right-start',
    'right',
    'right-end',
    'bottom-end',
    'bottom',
    'bottom-start',
    'left-end',
    'left',
    'left-start',
  ];
  return (
    <TestCellContainer darkMode={darkMode}>
      <div
        style={{
          display: 'inline-block',
          overflow: 'auto',
          padding: 100,
        }}
      >
        <Card
          ref={ref}
          style={{
            width: 300,
            height: 300,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Card.Body>
            Target: We set font to sans serif so we don't have to wait for roboto to load
          </Card.Body>
        </Card>
        {placements.map(placement => (
          <Popper
            key={placement}
            placement={placement}
            popperOptions={{
              modifiers: [
                // keep the tooltips from moving - no matter what!
                {name: 'flip', enabled: false},
                {name: 'preventOverflow', enabled: false},
                {name: 'fallbackModifier', enabled: false},
              ],
            }}
            open={true}
            anchorElement={ref}
          >
            <TooltipContainer
              style={{fontFamily: 'sans-serif'}}
              transformOrigin={null}
              data-color-mode={darkMode ? 'dark' : undefined}
            >
              {placement}
            </TooltipContainer>
          </Popper>
        ))}
      </div>
    </TestCellContainer>
  );
};

export const Placements = {
  parameters: {
    chromatic: {
      disable: false,
    },
  },
  render: () => <PlacementsTest />,
};

export const PlacementsInDarkMode = {
  parameters: {
    chromatic: {
      disable: false,
    },
  },
  render: () => <PlacementsTest darkMode />,
};

const PlacementsFocusTest = ({darkMode}: {darkMode?: boolean}) => {
  const ref = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    document.body.setAttribute('data-whatinput', 'keyboard');
  }, []);

  const placements: Placement[] = [
    'top-start',
    'top',
    'top-end',
    'right-start',
    'right',
    'right-end',
    'bottom-end',
    'bottom',
    'bottom-start',
    'left-end',
    'left',
    'left-start',
  ];
  return (
    <TestCellContainer darkMode={darkMode}>
      <StaticStates>
        <div
          style={{
            display: 'inline-block',
            overflow: 'auto',
            padding: 100,
          }}
        >
          <SecondaryButton
            className="focus"
            ref={ref}
            cs={{
              [buttonStencil.vars.background]: 'transparent',
              width: 300,
              height: 300,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 4,
            }}
          >
            <span style={{whiteSpace: 'normal', textOverflow: 'initial', overflow: 'visible'}}>
              Target: We set font to sans serif so we don't have to wait for roboto to load
            </span>
          </SecondaryButton>
          {placements.map(placement => (
            <Popper
              key={placement}
              placement={placement}
              popperOptions={{
                modifiers: [
                  // keep the tooltips from moving - no matter what!
                  {name: 'flip', enabled: false},
                  {name: 'preventOverflow', enabled: false},
                  {name: 'fallbackModifier', enabled: false},
                ],
              }}
              open={true}
              anchorElement={ref}
            >
              <TooltipContainer
                style={{fontFamily: 'sans-serif'}}
                transformOrigin={null}
                data-color-mode={darkMode ? 'dark' : undefined}
              >
                {placement}
              </TooltipContainer>
            </Popper>
          ))}
        </div>
      </StaticStates>
    </TestCellContainer>
  );
};

export const PlacementsFocus = {
  parameters: {
    chromatic: {
      disable: false,
    },
  },
  render: () => <PlacementsFocusTest />,
};
