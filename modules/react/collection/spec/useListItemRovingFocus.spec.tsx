import {fireEvent, render, screen} from '@testing-library/react';
import React from 'react';

import {
  ListBox,
  ListItemProps,
  useListItemRegister,
  useListItemRovingFocus,
  useListModel,
} from '@workday/canvas-kit-react/collection';
import {composeHooks, createSubcomponent} from '@workday/canvas-kit-react/common';

const RovingItem = createSubcomponent('li')({
  displayName: 'RovingItem',
  modelHook: useListModel,
  elemPropsHook: composeHooks(useListItemRovingFocus, useListItemRegister),
})<ListItemProps>((elemProps, Element) => <Element {...elemProps} />);

const allItems = [
  {id: 'first', text: 'First'},
  {id: 'second', text: 'Second'},
  {id: 'third', text: 'Third'},
];

const DynamicList = ({initialItems = allItems}: {initialItems?: typeof allItems}) => {
  const [items, setItems] = React.useState(initialItems);

  return (
    <>
      <button onClick={() => setItems(allItems)}>Restore items</button>
      <button onClick={() => setItems(prev => prev.filter(item => item.id !== 'third'))}>
        Remove third
      </button>
      <ListBox items={items} shouldVirtualize={false}>
        {item => <RovingItem>{item.text}</RovingItem>}
      </ListBox>
    </>
  );
};

const getTabStops = () =>
  screen.getAllByRole('listitem').filter(item => item.getAttribute('tabindex') === '0');

describe('useListItemRovingFocus', () => {
  describe('when the item holding the cursor is removed from items', () => {
    it('should make the first remaining item the tab stop', () => {
      render(<DynamicList />);

      fireEvent.click(screen.getByText('Third'));
      expect(getTabStops().map(item => item.textContent)).toEqual(['Third']);

      fireEvent.click(screen.getByRole('button', {name: 'Remove third'}));

      expect(getTabStops().map(item => item.textContent)).toEqual(['First']);
    });

    it('should move the cursor with the arrow keys afterwards', () => {
      render(<DynamicList />);

      fireEvent.click(screen.getByText('Third'));
      fireEvent.click(screen.getByRole('button', {name: 'Remove third'}));
      fireEvent.keyDown(screen.getByText('First'), {key: 'ArrowDown'});

      expect(getTabStops().map(item => item.textContent)).toEqual(['Second']);
    });
  });

  describe('when the cursor item is still in items', () => {
    it('should keep the cursor where it is', () => {
      render(<DynamicList />);

      fireEvent.click(screen.getByText('Second'));
      fireEvent.click(screen.getByRole('button', {name: 'Remove third'}));

      expect(getTabStops().map(item => item.textContent)).toEqual(['Second']);
    });
  });

  describe('when the cursor is provided with static items', () => {
    it('should keep the initial cursor instead of moving to the first item', () => {
      render(
        <ListBox initialCursorId="second">
          <RovingItem data-id="first">First</RovingItem>
          <RovingItem data-id="second">Second</RovingItem>
          <RovingItem data-id="third">Third</RovingItem>
        </ListBox>
      );

      expect(getTabStops().map(item => item.textContent)).toEqual(['Second']);
    });
  });

  describe('when items is empty', () => {
    it('should not set a tab stop until items are added', () => {
      render(<DynamicList initialItems={[]} />);

      expect(screen.queryAllByRole('listitem')).toHaveLength(0);

      fireEvent.click(screen.getByRole('button', {name: 'Restore items'}));

      expect(getTabStops().map(item => item.textContent)).toEqual(['First']);
    });
  });
});
