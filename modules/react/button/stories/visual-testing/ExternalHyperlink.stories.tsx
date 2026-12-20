import React from 'react';

import {ExternalHyperlink} from '@workday/canvas-kit-react/button';
import {CanvasProvider} from '@workday/canvas-kit-react/common';
import {Flex} from '@workday/canvas-kit-react/layout';
import {
  ComponentStatesTable,
  StaticStates,
  permutateProps,
} from '@workday/canvas-kit-react/testing';
import {BodyText, Subtext} from '@workday/canvas-kit-react/text';
import {system} from '@workday/canvas-tokens-web';

import {TestCellContainer} from '../../../../../utils/storybook';

export default {
  title: 'Testing/Buttons/Button/ExternalHyperlink',
  component: ExternalHyperlink,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

const ExternalHyperlinkTest = ({darkMode}: {darkMode?: boolean}) => {
  return (
    <React.Fragment>
      <StaticStates>
        <ComponentStatesTable
          rowProps={permutateProps({
            variant: [
              {label: 'Default', value: undefined},
              {label: 'Inverse', value: 'inverse'},
              {label: 'Secondary', value: 'secondary'},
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
          {props => (
            <TestCellContainer darkMode={darkMode} variant={props.variant}>
              <Subtext as="span" size="large" variant={props.variant}>
                Here's a{' '}
                <ExternalHyperlink {...props} iconLabel="Opens link in new window">
                  Link
                </ExternalHyperlink>{' '}
                to something
              </Subtext>
            </TestCellContainer>
          )}
        </ComponentStatesTable>
      </StaticStates>
      <Flex cs={{flexDirection: 'column', gap: system.gap.sm}}>
        <h3>Typography</h3>
        <Subtext size="large">
          The quick{' '}
          <ExternalHyperlink iconLabel="Opens link in new window">brown fox</ExternalHyperlink>{' '}
          jumps over the lazy dog
        </Subtext>
        <BodyText size="small">
          The quick{' '}
          <ExternalHyperlink iconLabel="Opens link in new window">brown fox</ExternalHyperlink>{' '}
          jumps over the lazy dog
        </BodyText>
        <BodyText size="medium">
          The quick{' '}
          <ExternalHyperlink iconLabel="Opens link in new window">brown fox</ExternalHyperlink>{' '}
          jumps over the lazy dog
        </BodyText>
        <BodyText size="large">
          The quick{' '}
          <ExternalHyperlink iconLabel="Opens link in new window">brown fox</ExternalHyperlink>{' '}
          jumps over the lazy dog
        </BodyText>
      </Flex>
      <CanvasProvider dir="rtl">
        <Flex cs={{flexDirection: 'column', gap: system.gap.sm}}>
          <Subtext size="large">
            השועל החום{' '}
            <ExternalHyperlink iconLabel="Opens link in new window">המהיר</ExternalHyperlink> קופץ
            מעל הכלב העצל
          </Subtext>
          <BodyText size="small">
            השועל החום{' '}
            <ExternalHyperlink iconLabel="Opens link in new window">המהיר</ExternalHyperlink> קופץ
            מעל הכלב העצל
          </BodyText>
          <BodyText size="medium">
            השועל החום{' '}
            <ExternalHyperlink iconLabel="Opens link in new window">המהיר</ExternalHyperlink> קופץ
            מעל הכלב העצל
          </BodyText>
          <BodyText size="large">
            השועל החום{' '}
            <ExternalHyperlink iconLabel="Opens link in new window">המהיר</ExternalHyperlink> קופץ
            מעל הכלב העצל
          </BodyText>
        </Flex>
      </CanvasProvider>
    </React.Fragment>
  );
};

export const ExternalHyperlinkStates = {
  render: () => <ExternalHyperlinkTest />,
};

export const ExternalHyperlinkStatesInDarkMode = {
  render: () => <ExternalHyperlinkTest darkMode />,
};
