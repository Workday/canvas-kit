import {render} from '@testing-library/react';
import * as React from 'react';

import {ActionBar, useActionBarModel} from '@workday/canvas-kit-react/action-bar';
import {PrimaryButton} from '@workday/canvas-kit-react/button';

import type {ParityCase} from '../fingerprint';

type ActionItem = {id: string; text: string};

const items: ActionItem[] = [
  {id: 'first', text: 'First Action'},
  {id: 'second', text: 'Second Action'},
  {id: 'third', text: 'Third Action'},
];

const OverflowActionBar = () => {
  const model = useActionBarModel({items});

  return (
    <ActionBar model={model}>
      <ActionBar.List
        position="relative"
        as="section"
        aria-label="Action Bar"
        overflowButton={<ActionBar.OverflowButton aria-label="More actions" />}
      >
        {(item: ActionItem, index) =>
          index === 0 ? (
            <ActionBar.Item as={PrimaryButton}>{item.text}</ActionBar.Item>
          ) : (
            <ActionBar.Item>{item.text}</ActionBar.Item>
          )
        }
      </ActionBar.List>
      <ActionBar.Menu.Popper>
        <ActionBar.Menu.Card>
          <ActionBar.Menu.List>
            {(item: ActionItem) => <ActionBar.Menu.Item>{item.text}</ActionBar.Menu.Item>}
          </ActionBar.Menu.List>
        </ActionBar.Menu.Card>
      </ActionBar.Menu.Popper>
    </ActionBar>
  );
};

export const cases: Record<string, ParityCase> = {
  basic: () => {
    render(
      <ActionBar>
        <ActionBar.List position="relative" as="section" aria-label="Action Bar">
          <ActionBar.Item as={PrimaryButton}>First Action</ActionBar.Item>
          <ActionBar.Item>Second Action</ActionBar.Item>
        </ActionBar.List>
      </ActionBar>
    );
  },
  'dynamic items with overflow button': () => {
    render(<OverflowActionBar />);
  },
};
