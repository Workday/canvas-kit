import {fireEvent, render, screen} from '@testing-library/react';
import * as React from 'react';

import {Menu} from '@workday/canvas-kit-react/menu';
import {plusIcon} from '@workday/canvas-system-icons-web';

import type {ParityCase} from '../fingerprint';

const MenuExample = () => (
  <Menu>
    <Menu.Target>Open</Menu.Target>
    <Menu.Popper>
      <Menu.Card>
        <Menu.List>
          <Menu.Item>First</Menu.Item>
          <Menu.Item aria-disabled>Disabled</Menu.Item>
          <Menu.Divider />
          <Menu.Item>
            <Menu.Item.Icon icon={plusIcon} />
            <Menu.Item.Text>With icon</Menu.Item.Text>
          </Menu.Item>
        </Menu.List>
      </Menu.Card>
    </Menu.Popper>
  </Menu>
);

export const cases: Record<string, ParityCase> = {
  closed: () => {
    render(<MenuExample />);
  },
  open: () => {
    render(<MenuExample />);
    fireEvent.click(screen.getByRole('button', {name: 'Open'}));
  },
};
