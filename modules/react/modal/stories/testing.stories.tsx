import ReactDOM from 'react-dom';

import {DeleteButton, PrimaryButton} from '@workday/canvas-kit-react/button';
import {CanvasProvider} from '@workday/canvas-kit-react/common';
import {Box, Flex} from '@workday/canvas-kit-react/layout';
import {Modal, useModalModel} from '@workday/canvas-kit-react/modal';
import {createStyles, px2rem} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

import {TestCellContainer} from '../../../../utils/storybook';

import {DynamicTrigger as DynamicTriggerExample} from './examples/DynamicTrigger';
import {IframeTest as IframeTestExample} from './examples/IframeTest';
import {ModalWithPopup as ModalWithPopupExample} from './examples/ModalWithPopup';
import {ModalWithPopupRTL as ModalWithPopupRTLExample} from './examples/ModalWithPopupRTL';
import {NoTargetRTL as NoTargetRTLExample} from './examples/NoTargetRTL';
import {PreviousFocus as PreviousFocusExample} from './examples/PreviousFocus';
import {StackedModals as StackedModalsExample} from './examples/StackedModals';
import {WithRadioButtons as WithRadioButtonsExample} from './examples/WithRadioButtons';
import {WithTooltips as WithTooltipsExample} from './examples/WithTooltips';

export default {
  title: 'Testing/Popups/Modal',
  component: Modal,
  parameters: {
    chromatic: {
      pauseAnimationAtEnd: true,
    },
  },
};

export const AccessibilityTest = {
  render: () => {
    return (
      <>
        <Modal>
          <Modal.Target as={DeleteButton}>Delete Item</Modal.Target>
          <Modal.Overlay>
            <Modal.Card>
              <Modal.CloseIcon aria-label="Close" />
              <Modal.Heading>Delete Item</Modal.Heading>
              <Modal.Body>
                <p>Are you sure you want to delete the item?</p>
                <Flex cs={{gap: system.gap.md}}>
                  <Modal.CloseButton as={DeleteButton}>Delete</Modal.CloseButton>
                  <Modal.CloseButton>Cancel</Modal.CloseButton>
                </Flex>
              </Modal.Body>
            </Modal.Card>
          </Modal.Overlay>
        </Modal>
        <p>The content below should be hidden from assistive technology while the modal is open.</p>
        <p>
          <a href="#">Link</a>
        </p>

        <button type="button">Button</button>
        <p tabIndex={0}>Focusable div</p>

        <div>
          <label htmlFor="text">Text input</label>
          <input type="text" id="text" />
        </div>

        <div>
          <label htmlFor="radio">Radio</label> <input type="radio" id="radio" />
        </div>

        <div>
          <label htmlFor="check">Checkbox</label>
          <input type="checkbox" />
        </div>

        <div>
          <label htmlFor="textarea">Text area</label>
          <textarea id="textarea"></textarea>
        </div>

        <div>
          <label htmlFor="pet-select">Choose a pet:</label>
          <select name="pets" id="pet-select">
            <option value="">Please choose an option</option>
            <option value="dog">Dog</option>
            <option value="cat">Cat</option>
            <option value="hamster">Hamster</option>
            <option value="parrot">Parrot</option>
            <option value="spider">Spider</option>
            <option value="goldfish">Goldfish</option>
          </select>
        </div>

        <div>
          <iframe title="iframe test" src="/" width="300" height="300"></iframe>
        </div>
      </>
    );
  },
};

export const WithRadioButtons = {
  render: WithRadioButtonsExample,
};

export const StackedModals = {
  render: StackedModalsExample,
};

export const ModalWithPopup = {
  render: ModalWithPopupExample,
};

export const ModalWithPopupRTL = {
  render: ModalWithPopupRTLExample,
};

export const NoTargetRTL = {
  render: NoTargetRTLExample,
};

export const WithTooltips = {
  render: WithTooltipsExample,
};

export const IframeTest = {
  render: IframeTestExample,
};

const TestContent = () => {
  const content = (
    <div
      style={{
        color: 'white',
        zIndex: 1,
        position: 'relative',
      }}
    >
      This text should be invisible if the Modal is rendering correctly. It is white text on a white
      background. The Popup Stack should set up the zIndex of the Modal's overlay. If rendered
      incorrectly, the text will be visible on top of the overlay.
    </div>
  );

  return ReactDOM.createPortal(content, document.body);
};

const TestModal = ({darkMode}: {darkMode?: boolean}) => {
  const model = useModalModel({
    initialVisibility: 'visible',
  });
  return (
    <TestCellContainer darkMode={darkMode}>
      <TestContent />
      <Modal model={model}>
        {/* The modal is portaled out of the cell, so the color mode is set on the overlay */}
        <Modal.Overlay cs={{animation: 'none'}} data-color-mode={darkMode ? 'dark' : undefined}>
          <Modal.Card cs={{animation: 'none'}}>
            <Modal.CloseIcon aria-label="Close" />
            <Modal.Heading>Small Width Modal</Modal.Heading>
            <Modal.Body>
              <Box as="p" cs={{marginBlock: '0'}}>
                This modal should appear on the bottom of the screen for mobile devices. Chromatic
                uses a version of Chrome that makes it appear on the top and is a known issue.
              </Box>
            </Modal.Body>
            <Flex cs={{gap: system.gap.md, padding: system.padding.xs}}>
              <Modal.CloseButton as={PrimaryButton}>Delete</Modal.CloseButton>
              <Modal.CloseButton>Cancel</Modal.CloseButton>
            </Flex>
          </Modal.Card>
        </Modal.Overlay>
      </Modal>
    </TestCellContainer>
  );
};

export const ModalSmallWidth = {
  parameters: {
    chromatic: {
      disable: false,
      viewports: [320, 1200],
    },
  },
  render: () => <TestModal />,
};

export const ModalSmallWidthInDarkMode = {
  parameters: {
    chromatic: {
      disable: false,
      viewports: [320, 1200],
    },
  },
  render: () => <TestModal darkMode />,
};

const ModalRTLTest = ({darkMode}: {darkMode?: boolean}) => {
  const model = useModalModel({
    initialVisibility: 'visible',
  });
  return (
    <TestCellContainer darkMode={darkMode}>
      <CanvasProvider dir="rtl">
        <Modal model={model}>
          <Modal.Target cs={{display: 'none'}}></Modal.Target>
          <Modal.Overlay cs={{animation: 'none'}} data-color-mode={darkMode ? 'dark' : undefined}>
            <Modal.Card cs={{animation: 'none', width: px2rem(300)}}>
              <Modal.CloseIcon aria-label="" />
              <Modal.Heading>למחוק פריט</Modal.Heading>
              <Modal.Body>האם ברצונך למחוק פריט זה</Modal.Body>
            </Modal.Card>
          </Modal.Overlay>
        </Modal>
      </CanvasProvider>
    </TestCellContainer>
  );
};

export const ModalRTL = {
  parameters: {
    chromatic: {
      disable: false,
    },
  },
  render: () => <ModalRTLTest />,
};

export const ModalRTLInDarkMode = {
  parameters: {
    chromatic: {
      disable: false,
    },
  },
  render: () => <ModalRTLTest darkMode />,
};

const customTheme = createStyles({
  '--cnvs-brand-primary-base': 'purple',
  '--cnvs-brand-primary-accent': 'turquoise',
  '--cnvs-brand-focus': 'turquoise',
  '--cnvs-brand-alert-inner': 'coral',
  '--cnvs-brand-error-inner': 'crimson',
  '--cnvs-brand-success-base': 'aquamarine',
  '--cnvs-brand-neutral-base': 'gray',
});

const CustomThemeModalTest = ({darkMode}: {darkMode?: boolean}) => {
  const model = useModalModel({
    initialVisibility: 'visible',
  });
  return (
    <TestCellContainer darkMode={darkMode}>
      <CanvasProvider>
        <Modal model={model}>
          {/* We are only adding the custom theme via class name for testing purposes. Custom themes should be set on the :root element in CSS using CSS variables */}
          <Modal.Overlay
            cs={{animation: 'none'}}
            className={customTheme}
            data-color-mode={darkMode ? 'dark' : undefined}
          >
            <Modal.Card cs={{animation: 'none'}}>
              <Modal.CloseIcon aria-label="Close" />
              <Modal.Heading>MIT License</Modal.Heading>
              <Modal.Body>
                <Box as="p" cs={{marginBlock: '0'}}>
                  Permission is hereby granted, free of charge, to any person obtaining a copy of
                  this software and associated documentation files (the "Software").
                </Box>
              </Modal.Body>
              <Flex cs={{gap: system.gap.md, padding: system.padding.xs}}>
                <Modal.CloseButton as={PrimaryButton}>Acknowledge</Modal.CloseButton>
                <Modal.CloseButton>Cancel</Modal.CloseButton>
              </Flex>
            </Modal.Card>
          </Modal.Overlay>
        </Modal>
      </CanvasProvider>
    </TestCellContainer>
  );
};

export const CustomThemeModal = {
  parameters: {
    chromatic: {
      disable: false,
    },
  },
  render: () => <CustomThemeModalTest />,
};

export const CustomThemeModalInDarkMode = {
  parameters: {
    chromatic: {
      disable: false,
    },
  },
  render: () => <CustomThemeModalTest darkMode />,
};

export const PreviousFocus = {render: PreviousFocusExample};
export const DynamicTrigger = {render: DynamicTriggerExample};
