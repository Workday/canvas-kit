import {Box} from '@workday/canvas-kit-react/layout';
import {ComponentStatesTable, StaticStates} from '@workday/canvas-kit-react/testing';
import {px2rem} from '@workday/canvas-kit-styling';
import {base, system} from '@workday/canvas-tokens-web';

import {BodyText, Heading, LabelText, Subtext, Text, Title} from '../';
import {TestCellContainer} from '../../../../utils/storybook';

type TypeStateProp = {
  size: 'small' | 'medium' | 'large';
  variant?: 'error' | 'hint' | 'inverse';
  darkMode?: boolean;
};

export default {
  title: 'Testing/Containers/Text',
  component: Text,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

export const TextStates = {
  render: () => (
    <StaticStates>
      <ComponentStatesTable
        rowProps={[
          {
            label: 'Default',
            props: {},
          },
          {
            label: 'With font-size as a token value of 8',
            props: {cs: {fontSize: 8}},
          },
          {
            label: 'With regular font-size value of 1.25rem',
            props: {cs: {fontSize: '1.25rem'}},
          },
          {
            label: 'With regular font-weight value of 400',
            props: {cs: {fontWeight: 400}},
          },
          {
            label: 'With font-weight as a token value of normal',
            props: {cs: {fontWeight: system.fontWeight.regular}, as: 'h3'},
          },
          {
            label: 'With monospace font-family value',
            props: {cs: {fontFamily: system.fontFamily.mono}},
          },
          {
            label: 'With color',
            props: {cs: {color: base.blue100}},
          },
          {
            label: 'With variant',
            props: {variant: 'error'},
          },
          {
            label: 'With letter-spacing of 0.5rem',
            props: {cs: {letterSpacing: '0.5rem'}},
          },
          {
            label: 'With line-height of 2.5rem',
            props: {cs: {lineHeight: '2.5rem'}},
          },
          {
            label: 'Aligned to the right',
            props: {cs: {textAlign: 'right'}},
          },
          {
            label: 'With text-decoration',
            props: {cs: {textDecoration: 'underline'}},
          },
          {
            label: 'Transformed to uppercase',
            props: {cs: {textTransform: 'uppercase'}},
          },
          {
            label: 'With text-shadow',
            props: {cs: {textShadow: `2px 2px ${base.blue100}`}},
          },
          {
            label: 'With white-space changed to nowrap',
            props: {cs: {whiteSpace: 'nowrap'}},
          },
          {
            label: 'With word-break changed to break-all',
            props: {cs: {wordBreak: 'break-all'}},
          },
        ]}
        columnProps={[
          {label: 'Examples', props: {}},
          {label: 'Dark Mode', props: {darkMode: true}},
        ]}
      >
        {({darkMode, ...props}) => (
          <TestCellContainer darkMode={darkMode}>
            <Box cs={{width: px2rem(350)}}>
              <Text as="p" {...props}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </Text>
            </Box>
          </TestCellContainer>
        )}
      </ComponentStatesTable>
    </StaticStates>
  ),
};

export const TitleStates = {
  render: () => (
    <StaticStates>
      <ComponentStatesTable
        rowProps={[
          {label: 'Small Size', props: {size: 'small'}},
          {label: 'Small Size Dark Mode', props: {size: 'small', darkMode: true}},
          {label: 'Medium Size', props: {size: 'medium'}},
          {label: 'Medium Size Dark Mode', props: {size: 'medium', darkMode: true}},
          {label: 'Large Size', props: {size: 'large'}},
          {label: 'Large Size Dark Mode', props: {size: 'large', darkMode: true}},
        ]}
        columnProps={[
          {
            label: 'Default',
            props: {},
          },
          {
            label: 'Hint variant',
            props: {variant: 'hint'},
          },
          {
            label: 'Error variant',
            props: {variant: 'error'},
          },
          {
            label: 'Inverse variant',
            props: {variant: 'inverse'},
          },
        ]}
      >
        {({darkMode, ...props}: TypeStateProp) => (
          <TestCellContainer
            darkMode={darkMode}
            variant={props.variant === 'inverse' ? 'inverse' : undefined}
          >
            <Title {...props}>Lorem ipsum title.</Title>
          </TestCellContainer>
        )}
      </ComponentStatesTable>
    </StaticStates>
  ),
};

export const HeadingStates = {
  render: () => (
    <StaticStates>
      <ComponentStatesTable
        rowProps={[
          {label: 'Small Size', props: {size: 'small'}},
          {label: 'Small Size Dark Mode', props: {size: 'small', darkMode: true}},
          {label: 'Medium Size', props: {size: 'medium'}},
          {label: 'Medium Size Dark Mode', props: {size: 'medium', darkMode: true}},
          {label: 'Large Size', props: {size: 'large'}},
          {label: 'Large Size Dark Mode', props: {size: 'large', darkMode: true}},
        ]}
        columnProps={[
          {
            label: 'Examples',
            props: {},
          },
          {
            label: 'Hint variant',
            props: {variant: 'hint'},
          },
          {
            label: 'Error variant',
            props: {variant: 'error'},
          },
          {
            label: 'Inverse variant',
            props: {variant: 'inverse'},
          },
        ]}
      >
        {({darkMode, ...props}: TypeStateProp) => (
          <TestCellContainer
            darkMode={darkMode}
            variant={props.variant === 'inverse' ? 'inverse' : undefined}
          >
            <Heading {...props}>Lorem ipsum title.</Heading>
          </TestCellContainer>
        )}
      </ComponentStatesTable>
    </StaticStates>
  ),
};

export const SubtextStates = {
  render: () => (
    <StaticStates>
      <ComponentStatesTable
        rowProps={[
          {label: 'Small Size', props: {size: 'small'}},
          {label: 'Small Size Dark Mode', props: {size: 'small', darkMode: true}},
          {label: 'Medium Size', props: {size: 'medium'}},
          {label: 'Medium Size Dark Mode', props: {size: 'medium', darkMode: true}},
          {label: 'Large Size', props: {size: 'large'}},
          {label: 'Large Size Dark Mode', props: {size: 'large', darkMode: true}},
        ]}
        columnProps={[
          {
            label: 'Examples',
            props: {},
          },
          {
            label: 'Hint variant',
            props: {variant: 'hint'},
          },
          {
            label: 'Error variant',
            props: {variant: 'error'},
          },
          {
            label: 'Inverse variant',
            props: {variant: 'inverse'},
          },
        ]}
      >
        {({darkMode, ...props}: TypeStateProp) => (
          <TestCellContainer
            darkMode={darkMode}
            variant={props.variant === 'inverse' ? 'inverse' : undefined}
          >
            <Subtext {...props}>Lorem ipsum title.</Subtext>
          </TestCellContainer>
        )}
      </ComponentStatesTable>
    </StaticStates>
  ),
};

export const BodyTextStates = {
  render: () => (
    <StaticStates>
      <ComponentStatesTable
        rowProps={[
          {label: 'Small Size', props: {size: 'small'}},
          {label: 'Small Size Dark Mode', props: {size: 'small', darkMode: true}},
          {label: 'Medium Size', props: {size: 'medium'}},
          {label: 'Medium Size Dark Mode', props: {size: 'medium', darkMode: true}},
          {label: 'Large Size', props: {size: 'large'}},
          {label: 'Large Size Dark Mode', props: {size: 'large', darkMode: true}},
        ]}
        columnProps={[
          {
            label: 'Examples',
            props: {},
          },
          {
            label: 'Hint variant',
            props: {variant: 'hint'},
          },
          {
            label: 'Error variant',
            props: {variant: 'error'},
          },
          {
            label: 'Inverse variant',
            props: {variant: 'inverse'},
          },
        ]}
      >
        {({darkMode, ...props}: TypeStateProp) => (
          <TestCellContainer
            darkMode={darkMode}
            variant={props.variant === 'inverse' ? 'inverse' : undefined}
          >
            <BodyText {...props}>Lorem ipsum title.</BodyText>
          </TestCellContainer>
        )}
      </ComponentStatesTable>
    </StaticStates>
  ),
};

export const LabelStates = {
  render: () => (
    <StaticStates>
      <ComponentStatesTable
        rowProps={[
          {label: 'Default', props: {}},
          {label: 'Disabled', props: {disabled: true}},
          {label: 'Dark Mode', props: {darkMode: true}},
          {label: 'Disabled Dark Mode', props: {disabled: true, darkMode: true}},
        ]}
        columnProps={[
          {
            label: 'Examples',
            props: {},
          },
          {
            label: 'Hint variant',
            props: {variant: 'hint'},
          },
          {
            label: 'Error variant',
            props: {variant: 'error'},
          },
          {
            label: 'Inverse variant',
            props: {variant: 'inverse'},
          },
        ]}
      >
        {({darkMode, ...props}: TypeStateProp) => (
          <TestCellContainer
            darkMode={darkMode}
            variant={props.variant === 'inverse' ? 'inverse' : undefined}
          >
            <LabelText {...props}>Lorem ipsum title.</LabelText>
          </TestCellContainer>
        )}
      </ComponentStatesTable>
    </StaticStates>
  ),
};
