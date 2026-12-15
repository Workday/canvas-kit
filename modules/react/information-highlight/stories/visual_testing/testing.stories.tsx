import React from 'react';

import {InformationHighlight} from '@workday/canvas-kit-react/information-highlight';
import {
  ComponentStatesTable,
  StaticStates,
  permutateProps,
} from '@workday/canvas-kit-react/testing';

import {TestCellContainer} from '../../../../../utils/storybook';

export default {
  title: 'Testing/Indicators/Information Highlight',
  component: InformationHighlight,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

const InformationHighlightTest = ({darkMode}: {darkMode?: boolean}) => {
  return (
    <StaticStates>
      <ComponentStatesTable
        rowProps={permutateProps({
          variant: [
            {label: 'Default', value: 'default'},
            {label: 'Informational', value: 'informational'},
            {label: 'Caution', value: 'caution'},
            {label: 'Critical', value: 'critical'},
          ],
          content: [
            {label: 'Full', value: {heading: true, body: true, link: true}},
            {label: 'Heading and Body', value: {heading: true, body: true}},
            {label: 'Heading and Link', value: {heading: true, link: true}},
            {label: 'Body and Link', value: {body: true, link: true}},
            {label: 'Only Heading', value: {heading: true}},
            {label: 'Only Body', value: {body: true}},
            {
              label: 'Action Placement End',
              value: {heading: true, body: true, link: true, actionPlacement: 'end'},
            },
          ],
        })}
        columnProps={[
          {label: 'Low Emphasis', props: {emphasis: 'low'}},
          {label: 'High Emphasis', props: {emphasis: 'high'}},
        ]}
      >
        {props => {
          const {variant, emphasis, content} = props;
          const {heading, body, link, actionPlacement} = content;
          return (
            <TestCellContainer darkMode={darkMode}>
              <InformationHighlight
                variant={variant}
                emphasis={emphasis}
                actionPlacement={actionPlacement}
              >
                <InformationHighlight.Icon />
                {heading && (
                  <InformationHighlight.Heading>Lorem ipsum</InformationHighlight.Heading>
                )}
                {body && (
                  <InformationHighlight.Body>
                    {' '}
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                    incididunt ut labore et dolore magna aliqua.{' '}
                  </InformationHighlight.Body>
                )}
                {link && <InformationHighlight.Link>Link</InformationHighlight.Link>}
              </InformationHighlight>
            </TestCellContainer>
          );
        }}
      </ComponentStatesTable>
    </StaticStates>
  );
};

export const InformationHighlightStates = () => <InformationHighlightTest />;

export const InformationHighlightStatesInDarkMode = () => <InformationHighlightTest darkMode />;
