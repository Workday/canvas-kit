import React from 'react';

import {Breadcrumbs} from '@workday/canvas-kit-react/breadcrumbs';
import {CanvasProvider} from '@workday/canvas-kit-react/common';
import {ComponentStatesTable, StaticStates} from '@workday/canvas-kit-react/testing';
import {createStencil, px2rem} from '@workday/canvas-kit-styling';

import {TestCellContainer} from '../../../../utils/storybook';

export default {
  title: 'Testing/Navigation/Breadcrumbs',
  component: Breadcrumbs,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

const breadcrumbsItemStencil = createStencil({
  base: {},
  modifiers: {
    isTruncated: {
      true: {
        maxWidth: px2rem(100),
      },
    },
  },
});

export const DefaultStates = {
  render: () => {
    return (
      <StaticStates>
        <ComponentStatesTable
          rowProps={[
            {label: 'Without truncation', props: {}},
            {label: 'With Truncated items', props: {isTruncated: true}},
          ]}
          columnProps={[
            {label: 'Light Mode', props: {}},
            {label: 'Dark Mode', props: {darkMode: true}},
          ]}
        >
          {({darkMode, ...props}) => {
            return (
              <TestCellContainer darkMode={darkMode}>
                <Breadcrumbs aria-label="Breadcrumbs">
                  <Breadcrumbs.List>
                    <Breadcrumbs.Item>
                      <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
                    </Breadcrumbs.Item>
                    <Breadcrumbs.Item>
                      <Breadcrumbs.Link
                        href="#"
                        cs={breadcrumbsItemStencil({isTruncated: props.isTruncated})}
                      >
                        Breakfast Menus
                      </Breadcrumbs.Link>
                    </Breadcrumbs.Item>
                    <Breadcrumbs.CurrentItem
                      cs={breadcrumbsItemStencil({isTruncated: props.isTruncated})}
                    >
                      House Specialty Pies
                    </Breadcrumbs.CurrentItem>
                  </Breadcrumbs.List>
                </Breadcrumbs>
              </TestCellContainer>
            );
          }}
        </ComponentStatesTable>
      </StaticStates>
    );
  },
};

const breadcrumbsListStencil = createStencil({
  vars: {
    maxWidth: '',
  },
  base: ({maxWidth}) => ({
    maxWidth,
  }),
});

export const WithOverflowMenu = {
  render: () => {
    interface Breadcrumb {
      id: string;
      link?: string;
      text: string;
    }

    const [items] = React.useState<Breadcrumb[]>([
      {id: '1', text: 'Home', link: '/'},
      {id: '2', text: 'Second Link', link: '#'},
      {id: '3', text: 'Third Link', link: '#'},
      {id: '4', text: 'Fourth Link', link: '#'},
      {id: '5', text: 'Fifth Link', link: '#'},
      {id: '6', text: 'Sixth Link', link: '#'},
      {id: '7', text: 'Current'},
    ]);

    return (
      <StaticStates>
        <ComponentStatesTable
          rowProps={[
            {label: 'Lowest level', props: {maxWidth: 150}},
            {label: '2 items displayed', props: {maxWidth: 250}},
            {label: '3 items displayed', props: {maxWidth: 350}},
          ]}
          columnProps={[
            {label: 'Light Mode', props: {}},
            {label: 'Dark Mode', props: {darkMode: true}},
          ]}
        >
          {({darkMode, ...props}) => {
            return (
              <TestCellContainer darkMode={darkMode}>
                <Breadcrumbs items={items} aria-label="Breadcrumbs">
                  <Breadcrumbs.List
                    cs={breadcrumbsListStencil({maxWidth: px2rem(props.maxWidth)})}
                    overflowButton={<Breadcrumbs.OverflowButton aria-label="More links" />}
                  >
                    {item =>
                      item.link ? (
                        <Breadcrumbs.Item>
                          <Breadcrumbs.Link href={item.link}>{item.text}</Breadcrumbs.Link>
                        </Breadcrumbs.Item>
                      ) : (
                        <Breadcrumbs.CurrentItem>{item.text}</Breadcrumbs.CurrentItem>
                      )
                    }
                  </Breadcrumbs.List>
                  <Breadcrumbs.Menu.Popper>
                    <Breadcrumbs.Menu.Card cs={{maxWidth: px2rem(300), maxHeight: px2rem(200)}}>
                      <Breadcrumbs.Menu.List>
                        {(item: Breadcrumb) => (
                          <Breadcrumbs.Menu.Item>{item.text}</Breadcrumbs.Menu.Item>
                        )}
                      </Breadcrumbs.Menu.List>
                    </Breadcrumbs.Menu.Card>
                  </Breadcrumbs.Menu.Popper>
                </Breadcrumbs>
              </TestCellContainer>
            );
          }}
        </ComponentStatesTable>
      </StaticStates>
    );
  },
};

export const WithOverflowMenuHavingTwoItems = {
  render: () => {
    interface Breadcrumb {
      id: string;
      link?: string;
      text: string;
    }

    const [twoItems] = React.useState<Breadcrumb[]>([
      {id: '1', text: 'Home', link: '/'},
      {id: '2', text: 'Current'},
    ]);

    const [threeItems] = React.useState<Breadcrumb[]>([
      {id: '1', text: 'Home', link: '/'},
      {id: '2', text: 'Second Link', link: '#'},
      {id: '3', text: 'Current'},
    ]);

    return (
      <StaticStates>
        <ComponentStatesTable
          rowProps={[
            {label: 'Overflow with only 2 items total', props: {maxWidth: 150, items: twoItems}},
            {label: 'Overflow with only 3 items total', props: {maxWidth: 250, items: threeItems}},
          ]}
          columnProps={[
            {label: 'Light Mode', props: {}},
            {label: 'Dark Mode', props: {darkMode: true}},
          ]}
        >
          {({darkMode, ...props}) => {
            return (
              <TestCellContainer darkMode={darkMode}>
                <Breadcrumbs items={props.items} aria-label="Breadcrumbs">
                  <Breadcrumbs.List
                    maxWidth={props.maxWidth}
                    overflowButton={<Breadcrumbs.OverflowButton aria-label="More links" />}
                  >
                    {item =>
                      item.link ? (
                        <Breadcrumbs.Item>
                          <Breadcrumbs.Link href={item.link}>{item.text}</Breadcrumbs.Link>
                        </Breadcrumbs.Item>
                      ) : (
                        <Breadcrumbs.CurrentItem>{item.text}</Breadcrumbs.CurrentItem>
                      )
                    }
                  </Breadcrumbs.List>
                  <Breadcrumbs.Menu.Popper>
                    <Breadcrumbs.Menu.Card cs={{maxWidth: px2rem(300), maxHeight: px2rem(200)}}>
                      <Breadcrumbs.Menu.List>
                        {(item: Breadcrumb) => (
                          <Breadcrumbs.Menu.Item>{item.text}</Breadcrumbs.Menu.Item>
                        )}
                      </Breadcrumbs.Menu.List>
                    </Breadcrumbs.Menu.Card>
                  </Breadcrumbs.Menu.Popper>
                </Breadcrumbs>
              </TestCellContainer>
            );
          }}
        </ComponentStatesTable>
      </StaticStates>
    );
  },
};

export const RTLStates = {
  render: () => {
    return (
      <StaticStates>
        <ComponentStatesTable
          rowProps={[
            {label: 'Without truncation', props: {}},
            {label: 'With Truncated items', props: {isTruncated: true}},
          ]}
          columnProps={[
            {label: 'Light Mode', props: {}},
            {label: 'Dark Mode', props: {darkMode: true}},
          ]}
        >
          {({darkMode, ...props}) => {
            return (
              <TestCellContainer darkMode={darkMode}>
                <CanvasProvider dir="rtl">
                  <Breadcrumbs aria-label="Breadcrumbs">
                    <Breadcrumbs.List>
                      <Breadcrumbs.Item>
                        <Breadcrumbs.Link href="#">תנ״ך</Breadcrumbs.Link>
                      </Breadcrumbs.Item>
                      <Breadcrumbs.Item>
                        <Breadcrumbs.Link href="#" maxWidth={props.isTruncated ? 100 : undefined}>
                          משלי
                        </Breadcrumbs.Link>
                      </Breadcrumbs.Item>
                      <Breadcrumbs.CurrentItem maxWidth={props.isTruncated ? 100 : undefined}>
                        בני תורתי אל־תשכח ומצותי יצר לבך׃
                      </Breadcrumbs.CurrentItem>
                    </Breadcrumbs.List>
                  </Breadcrumbs>
                </CanvasProvider>
              </TestCellContainer>
            );
          }}
        </ComponentStatesTable>
      </StaticStates>
    );
  },
};
