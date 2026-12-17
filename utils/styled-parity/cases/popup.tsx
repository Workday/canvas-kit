import {fireEvent, render, screen} from '@testing-library/react';
import * as React from 'react';

import {Popup} from '@workday/canvas-kit-react/popup';

import type {ParityCase} from '../fingerprint';

const PopupExample = () => (
  <Popup>
    <Popup.Target>Open</Popup.Target>
    <Popup.Popper>
      <Popup.Card>
        <Popup.CloseIcon aria-label="Close" />
        <Popup.Heading>Heading</Popup.Heading>
        <Popup.Body>Body</Popup.Body>
        <Popup.CloseButton>Close</Popup.CloseButton>
      </Popup.Card>
    </Popup.Popper>
  </Popup>
);

export const cases: Record<string, ParityCase> = {
  closed: () => {
    render(<PopupExample />);
  },
  open: () => {
    render(<PopupExample />);
    fireEvent.click(screen.getByRole('button', {name: 'Open'}));
  },
};
