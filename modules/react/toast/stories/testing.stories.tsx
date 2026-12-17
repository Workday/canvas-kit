import {ComponentStatesTable, StaticStates} from '@workday/canvas-kit-react/testing';
import {Toast} from '@workday/canvas-kit-react/toast';
import {checkIcon, exclamationCircleIcon} from '@workday/canvas-system-icons-web';
import {system} from '@workday/canvas-tokens-web';

import {TestCellContainer} from '../../../../utils/storybook';

export default {
  title: 'Testing/Popups/Toast',
  component: Toast,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

export const ToastStates = {
  render: () => {
    return (
      <StaticStates>
        <ComponentStatesTable
          rowProps={[
            {
              label: 'Default',
              props: {
                mode: 'polite',
                icon: checkIcon,
                iconColor: system.color.fg.success.default,
                message: 'Your workbook was successfully processed.',
              },
            },
            {
              label: 'With Icon',
              props: {
                mode: 'polite',
                icon: checkIcon,
                iconColor: system.color.fg.success.default,
                message: 'Your workbook was successfully processed.',
              },
            },
            {
              label: 'On Close',
              props: {
                mode: 'alert',
                hasCloseIcon: true,
                icon: exclamationCircleIcon,
                iconColor: system.color.fg.danger.default,
                message: 'Your workbook has an error.',
              },
            },
            {
              label: 'With Action',
              props: {
                mode: 'dialog',
                hasAction: true,
                icon: checkIcon,
                iconColor: system.color.fg.success.default,
                message: 'Your workbook was successfully processed.',
              },
            },
            {
              label: 'With small padding',
              props: {
                mode: 'polite',
                hasCloseIcon: true,
                padding: '0px',
                icon: checkIcon,
                iconColor: system.color.fg.success.default,
                message: 'Your workbook was successfully processed.',
              },
            },
            {
              label: 'With no depth',
              props: {
                mode: 'polite',
                hasCloseIcon: true,
                depth: 'none',
                icon: checkIcon,
                iconColor: system.color.fg.success.default,
                message: 'Your workbook was successfully processed.',
              },
            },
            {
              label: 'With depth value set to 1',
              props: {
                mode: 'polite',
                hasCloseIcon: true,
                depth: 1,
                icon: checkIcon,
                iconColor: system.color.fg.success.default,
                message: 'Your workbook was successfully processed.',
              },
            },
            {
              label: 'With depth value set to 2',
              props: {
                mode: 'polite',
                hasCloseIcon: true,
                depth: 2,
                icon: checkIcon,
                iconColor: system.color.fg.success.default,
                message: 'Your workbook was successfully processed.',
              },
            },
            {
              label: 'With depth value set to 3',
              props: {
                mode: 'polite',
                hasCloseIcon: true,
                depth: 3,
                icon: checkIcon,
                iconColor: system.color.fg.success.default,
                message: 'Your workbook was successfully processed.',
              },
            },
            {
              label: 'With depth value set to 4',
              props: {
                mode: 'polite',
                hasCloseIcon: true,
                depth: 4,
                icon: checkIcon,
                iconColor: system.color.fg.success.default,
                message: 'Your workbook was successfully processed.',
              },
            },
            {
              label: 'With depth value set to 5',
              props: {
                mode: 'polite',
                hasCloseIcon: true,
                depth: 5,
                icon: checkIcon,
                iconColor: system.color.fg.success.default,
                message: 'Your workbook was successfully processed.',
              },
            },
            {
              label: 'With depth value set to 6',
              props: {
                mode: 'polite',
                hasCloseIcon: true,
                depth: 6,
                icon: checkIcon,
                iconColor: system.color.fg.success.default,
                message: 'Your workbook was successfully processed.',
              },
            },
            {
              label: 'With custom width',
              props: {
                mode: 'polite',
                hasCloseIcon: true,
                width: 300,
                icon: checkIcon,
                iconColor: system.color.fg.success.default,
                message: 'Your workbook was successfully processed.',
              },
            },
            {
              label: 'With short mesage',
              props: {
                mode: 'alert',
                hasCloseIcon: true,
                width: 300,
                icon: exclamationCircleIcon,
                iconColor: system.color.fg.danger.default,
                message: 'There was an error',
              },
            },
          ]}
          columnProps={[
            {label: 'Light Mode', props: {}},
            {label: 'Dark Mode', props: {darkMode: true}},
          ]}
        >
          {({mode, hasCloseIcon, hasAction, icon, iconColor, darkMode, ...props}) => (
            <TestCellContainer darkMode={darkMode}>
              <Toast mode={mode} {...props}>
                <Toast.Icon icon={icon} color={iconColor} />
                <Toast.Body>
                  <Toast.Message>{props.message}</Toast.Message>
                  {hasAction && <Toast.Link href="#href">Custom Link</Toast.Link>}
                </Toast.Body>
                {hasCloseIcon && <Toast.CloseIcon aria-label="Close" />}
              </Toast>
            </TestCellContainer>
          )}
        </ComponentStatesTable>
      </StaticStates>
    );
  },
};
