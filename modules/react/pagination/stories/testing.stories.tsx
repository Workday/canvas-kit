import React from 'react';

import {ComponentStatesTable, StaticStates} from '@workday/canvas-kit-react/testing';

import {TestCellContainer, customColorTheme} from '../../../../utils/storybook';
import {
  Pagination,
  getLastPage,
  getVisibleResultsMax,
  getVisibleResultsMin,
} from '../lib/Pagination';

export default {
  title: 'Testing/Navigation/Pagination',
  component: Pagination,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

const TableRenderer = ({
  dir = 'ltr',
  theme,
  darkMode,
}: {
  dir?: 'ltr' | 'rtl';
  darkMode?: boolean;
  theme?: React.ComponentProps<typeof StaticStates>['theme'];
}) => {
  const resultCount = 10;
  const totalCount = 100;
  const lastPage = getLastPage(resultCount, totalCount);
  const isRTL = dir === 'rtl';

  return (
    <StaticStates theme={theme} dir={dir} style={{display: 'inline-block'}}>
      <ComponentStatesTable
        rowProps={[
          {label: 'Step Controls', props: {}},
          {label: 'Jump Controls', props: {shouldShowJumpControls: true}},
          {label: 'GoTo Form', props: {shouldShowJumpControls: true, shouldShowGoToForm: true}},
          {
            label: 'Additional Details',
            props: {
              shouldShowJumpControls: true,
              shouldShowGoToForm: true,
              shouldShowAddtionalDetails: true,
            },
          },
        ]}
        columnProps={[
          {label: 'First Page is Active', props: {}},
          {label: 'Middle Page is Active', props: {initialCurrentPage: 5}},
          {label: 'Last Page is Active', props: {initialCurrentPage: 10}},
        ]}
      >
        {props => (
          <TestCellContainer darkMode={darkMode}>
            <Pagination
              aria-label="Pagination"
              lastPage={lastPage}
              rangeSize={3}
              initialCurrentPage={props.initialCurrentPage}
            >
              <Pagination.Controls>
                {props.shouldShowJumpControls && (
                  <Pagination.JumpToFirstButton aria-label="First" />
                )}
                <Pagination.StepToPreviousButton aria-label="Previous" />
                <Pagination.PageList>
                  {({state}) =>
                    state.range.map(pageNumber => (
                      <Pagination.PageListItem key={pageNumber}>
                        <Pagination.PageButton
                          aria-label={`Page ${pageNumber}`}
                          pageNumber={pageNumber}
                        />
                      </Pagination.PageListItem>
                    ))
                  }
                </Pagination.PageList>
                <Pagination.StepToNextButton aria-label="Next" />
                {props.shouldShowJumpControls && <Pagination.JumpToLastButton aria-label="Last" />}
                {props.shouldShowGoToForm && (
                  <Pagination.GoToForm>
                    <Pagination.GoToTextInput aria-label="Go to page number" />
                    <Pagination.GoToLabel>
                      {() => (isRTL ? `من 100 صفحات` : `of ${totalCount} pages`)}
                    </Pagination.GoToLabel>
                  </Pagination.GoToForm>
                )}
              </Pagination.Controls>
              <Pagination.AdditionalDetails shouldHideDetails={!props.shouldShowAddtionalDetails}>
                {({state}) =>
                  isRTL
                    ? `${getVisibleResultsMax(
                        state.currentPage,
                        resultCount,
                        totalCount
                      )}-${getVisibleResultsMin(state.currentPage, resultCount)} من 100 صفحات`
                    : `${getVisibleResultsMin(state.currentPage, resultCount)}-${getVisibleResultsMax(
                        state.currentPage,
                        resultCount,
                        totalCount
                      )} of ${totalCount} pages`
                }
              </Pagination.AdditionalDetails>
            </Pagination>
          </TestCellContainer>
        )}
      </ComponentStatesTable>
    </StaticStates>
  );
};

export const VisualStatesLeftToRight = {
  render: () => {
    return (
      <>
        <h2>Left-To-Right Pagination</h2>
        <TableRenderer dir="ltr" />
      </>
    );
  },
};

export const VisualStatesThemed = {
  render: () => {
    return (
      <>
        <h2>Themed</h2>
        <TableRenderer theme={{canvas: customColorTheme}} />
      </>
    );
  },
};

export const VisualStatesRightToLeft = {
  render: () => {
    return (
      <>
        <h2>Right-To-Left Pagination</h2>
        <TableRenderer dir="rtl" />
      </>
    );
  },
};

export const PaginationDarkModeStates = {
  render: () => {
    return (
      <>
        <h2>Left-To-Right Pagination</h2>
        <TableRenderer dir="ltr" darkMode />
      </>
    );
  },
};
