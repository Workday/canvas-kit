import {fireEvent, render, screen} from '@testing-library/react';
import * as React from 'react';
import {renderToString} from 'react-dom/server';

import {Tabs} from '../lib/Tabs';
import {useTabsModel} from '../lib/useTabsModel';

describe('Tabs', () => {
  it('should render on a server without crashing', () => {
    const ssrRender = () =>
      renderToString(
        <Tabs>
          <Tabs.List>
            <Tabs.Item data-id="first">First Tab</Tabs.Item>
            <Tabs.Item data-id="second">Second Tab</Tabs.Item>
          </Tabs.List>
          <Tabs.Panel>First Tab contents</Tabs.Panel>
        </Tabs>
      );

    expect(ssrRender).not.toThrow();
  });

  // intent tab is covered by visual and Cypress tests

  it('should call "onSelect" when tab is selected', () => {
    const cb = vi.fn();
    const {container} = render(
      <Tabs onSelect={cb} initialSelectedIds={['first']}>
        <Tabs.List>
          <Tabs.Item data-id="first">First Tab</Tabs.Item>
          <Tabs.Item data-id="second">Second Tab</Tabs.Item>
        </Tabs.List>
        <Tabs.Panel>First Tab contents</Tabs.Panel>
      </Tabs>
    );

    fireEvent.click(screen.getByRole('tab', {name: 'Second Tab'}));
    expect(cb).toHaveBeenCalledWith(expect.objectContaining({id: 'second'}), expect.anything());
  });

  it('should not re-render endlessly when items are empty and initialTab and overflowButton are set', () => {
    let renderCount = 0;
    const items: {id: string; text: string}[] = [];

    const TestTabs = () => {
      renderCount++;
      // Guard so a regression fails the test instead of hanging the test run
      if (renderCount > 50) {
        throw new Error('Tabs did not settle after 50 renders');
      }
      const model = useTabsModel({items, initialTab: 'first'});
      return (
        <Tabs model={model}>
          <Tabs.List overflowButton={<Tabs.OverflowButton>More</Tabs.OverflowButton>}>
            {(item: {id: string; text: string}) => <Tabs.Item>{item.text}</Tabs.Item>}
          </Tabs.List>
        </Tabs>
      );
    };

    expect(() => render(<TestTabs />)).not.toThrow();
    expect(renderCount).toBeLessThan(10);
  });
});
