import {Hyperlink} from '@workday/canvas-kit-react/button';
import {Box} from '@workday/canvas-kit-react/layout';
import {
  ComponentStatesTable,
  StaticStates,
  permutateProps,
} from '@workday/canvas-kit-react/testing';
import {system} from '@workday/canvas-tokens-web';

import {TestCellContainer} from '../../../../../utils/storybook';

export default {
  title: 'Testing/Buttons/Button/Hyperlink',
  component: Hyperlink,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

const HyperlinkTest = ({darkMode}: {darkMode?: boolean}) => (
  <StaticStates>
    <ComponentStatesTable
      rowProps={permutateProps({
        variant: [
          {label: 'Default', value: undefined},
          {label: 'Inverse', value: 'inverse'},
          {label: 'Secondary', value: 'secondary'},
        ],
        linkType: [
          {label: 'Inline', value: undefined},
          {label: 'Standalone', value: 'standalone'},
        ],
      })}
      columnProps={permutateProps({
        className: [
          {label: 'Default', value: ''},
          {label: 'Hover', value: 'hover'},
          {label: 'Focus', value: 'focus'},
          {label: 'Focus Hover', value: 'focus hover'},
          {label: 'Active', value: 'active'},
          {label: 'Active Hover', value: 'active hover'},
          {label: 'Visited', value: 'visited'},
        ],
      })}
    >
      {(props: any) => (
        <TestCellContainer darkMode={darkMode} variant={props.variant}>
          <Box cs={{...system.type.subtext.lg}}>
            <Box
              as="span"
              cs={{color: props.variant === 'inverse' ? system.color.fg.inverse : undefined}}
            >
              Here's a <Hyperlink {...props}>Link</Hyperlink> to something
            </Box>
          </Box>
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

export const HyperlinkStates = {
  render: HyperlinkTest,
};

export const HyperlinkStatesInDarkMode = {
  render: () => <HyperlinkTest darkMode />,
};
