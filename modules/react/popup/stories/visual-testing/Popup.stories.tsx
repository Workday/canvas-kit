import {PrimaryButton} from '@workday/canvas-kit-react/button';
import {CanvasProvider} from '@workday/canvas-kit-react/common';
import {Popup, usePopupModel} from '@workday/canvas-kit-react/popup';
import {ComponentStatesTable, StaticStates} from '@workday/canvas-kit-react/testing';
import {px2rem} from '@workday/canvas-kit-styling';
import {base, system} from '@workday/canvas-tokens-web';

import {TestCellContainer} from '../../../../../utils/storybook';

export default {
  title: 'Testing/Popups/Popup',
  component: Popup,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

export const PopupStates = {
  render: () => (
    <StaticStates>
      <ComponentStatesTable
        rowProps={[
          {
            label: 'Default',
            props: {},
          },
          {
            label: 'On Close',
            props: {
              hasCloseIcon: true,
            },
          },
          {
            label: 'With Heading',
            props: {
              heading: 'Delete Item',
            },
          },
          {
            label: 'With zero padding',
            props: {
              heading: 'Delete Item',
              hasCloseIcon: true,
              cs: {padding: '0'},
            },
          },
          {
            label: 'With small padding',
            props: {
              heading: 'Delete Item',
              hasCloseIcon: true,
              cs: {padding: system.padding.md},
            },
          },
          {
            label: 'With no depth',
            props: {
              heading: 'Delete Item',
              hasCloseIcon: true,
              cs: {boxShadow: 'none'},
            },
          },
          {
            label: 'With depth value set to 1',
            props: {
              heading: 'Delete Item',
              hasCloseIcon: true,
              cs: {boxShadow: system.depth[1]},
            },
          },
          {
            label: 'With depth value set to 2',
            props: {
              heading: 'Delete Item',
              hasCloseIcon: true,
              cs: {boxShadow: system.depth[2]},
            },
          },
          {
            label: 'With depth value set to 3',
            props: {
              heading: 'Delete Item',
              hasCloseIcon: true,
              cs: {boxShadow: system.depth[3]},
            },
          },
          {
            label: 'With depth value set to 4',
            props: {
              heading: 'Delete Item',
              hasCloseIcon: true,
              cs: {boxShadow: system.depth[4]},
            },
          },
          {
            label: 'With depth value set to 5',
            props: {
              heading: 'Delete Item',
              hasCloseIcon: true,
              cs: {boxShadow: system.depth[5]},
            },
          },
          {
            label: 'With depth value set to 6',
            props: {
              heading: 'Delete Item',
              hasCloseIcon: true,
              cs: {boxShadow: system.depth[6]},
            },
          },
          {
            label: 'With custom width',
            props: {
              heading: 'Delete Item',
              hasCloseIcon: true,
              cs: {width: px2rem(300)},
            },
          },
          {
            label: 'With small close icon',
            props: {
              heading: 'Delete Item',
              hasCloseIcon: true,
              cs: {width: px2rem(300)},
              closeIconSize: 'small',
            },
          },
        ]}
        columnProps={[
          {label: 'Light Mode', props: {}},
          {label: 'Dark Mode', props: {darkMode: true}},
        ]}
      >
        {({heading, hasCloseIcon, closeIconSize, cs, darkMode, ...props}) => (
          <TestCellContainer darkMode={darkMode}>
            <Popup.Card cs={[{animation: 'none'}, cs]} {...props}>
              {hasCloseIcon ? <Popup.CloseIcon aria-label="" size={closeIconSize} /> : null}
              {heading ? <Popup.Heading>{heading}</Popup.Heading> : null}
              <Popup.Body>Your workbook was successfully processed.</Popup.Body>
            </Popup.Card>
          </TestCellContainer>
        )}
      </ComponentStatesTable>
    </StaticStates>
  ),
};

const PopupRTLTest = ({darkMode}: {darkMode?: boolean}) => {
  const model = usePopupModel({
    initialVisibility: 'visible',
  });
  return (
    <TestCellContainer darkMode={darkMode}>
      <CanvasProvider dir="rtl">
        <Popup model={model}>
          <Popup.Target cs={{display: 'none'}}></Popup.Target>
          <Popup.Popper>
            {/* The popper is portaled out of the cell, so the color mode is set on the content */}
            <Popup.Card
              cs={{animation: 'none', width: px2rem(300)}}
              data-color-mode={darkMode ? 'dark' : undefined}
            >
              <Popup.CloseIcon aria-label="" />
              <Popup.Heading>למחוק פריט</Popup.Heading>
              <Popup.Body>האם ברצונך למחוק פריט זה</Popup.Body>
            </Popup.Card>
          </Popup.Popper>
        </Popup>
      </CanvasProvider>
    </TestCellContainer>
  );
};

export const PopupRTL = {
  render: () => <PopupRTLTest />,
};

export const PopupRTLInDarkMode = {
  render: () => <PopupRTLTest darkMode />,
};

const PopupThemedTest = ({darkMode}: {darkMode?: boolean}) => {
  const model = usePopupModel({
    initialVisibility: 'visible',
  });
  return (
    <TestCellContainer darkMode={darkMode}>
      <CanvasProvider theme={{canvas: {palette: {primary: {main: base.magenta600}}}}}>
        <Popup model={model}>
          <Popup.Target as={PrimaryButton}>Primary Button</Popup.Target>
          <Popup.Popper>
            <Popup.Card
              cs={{animation: 'none', width: px2rem(300)}}
              data-color-mode={darkMode ? 'dark' : undefined}
            >
              <Popup.CloseIcon aria-label="" />
              <Popup.Heading>Title</Popup.Heading>
              <Popup.Body>Body</Popup.Body>
              <PrimaryButton>Primary Button</PrimaryButton>
            </Popup.Card>
          </Popup.Popper>
        </Popup>
      </CanvasProvider>
    </TestCellContainer>
  );
};

export const PopupThemed = {
  render: () => <PopupThemedTest />,
};

export const PopupThemedInDarkMode = {
  render: () => <PopupThemedTest darkMode />,
};
