import {render} from '@testing-library/react';
import * as React from 'react';

import {Breadcrumbs} from '@workday/canvas-kit-react/breadcrumbs';

import type {ParityCase} from '../fingerprint';

export const cases: Record<string, ParityCase> = {
  basic: () => {
    render(
      <Breadcrumbs aria-label="Breadcrumbs">
        <Breadcrumbs.List>
          <Breadcrumbs.Item>
            <Breadcrumbs.Link href="/">Home</Breadcrumbs.Link>
          </Breadcrumbs.Item>
          <Breadcrumbs.Item>
            <Breadcrumbs.Link href="/menus">Menus</Breadcrumbs.Link>
          </Breadcrumbs.Item>
          <Breadcrumbs.Item>
            <Breadcrumbs.Link href="/pies" maxWidth={100}>
              House Specialty Pies
            </Breadcrumbs.Link>
          </Breadcrumbs.Item>
          <Breadcrumbs.CurrentItem maxWidth={100}>Canvas Supreme</Breadcrumbs.CurrentItem>
        </Breadcrumbs.List>
      </Breadcrumbs>
    );
  },
  'dynamic items': () => {
    const items = [
      {id: 'home', text: 'Home'},
      {id: 'menus', text: 'Menus'},
      {id: 'lunch', text: 'Lunch'},
    ];

    render(
      <Breadcrumbs aria-label="Breadcrumbs" items={items}>
        <Breadcrumbs.List>
          {(item: (typeof items)[number]) => (
            <Breadcrumbs.Item>
              <Breadcrumbs.Link href={`/${item.id}`}>{item.text}</Breadcrumbs.Link>
            </Breadcrumbs.Item>
          )}
        </Breadcrumbs.List>
      </Breadcrumbs>
    );
  },
};
