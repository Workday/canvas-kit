import {fireEvent, render} from '@testing-library/react';
import * as React from 'react';

import {Pill} from '@workday/canvas-kit-react/pill';
import {createStyles} from '@workday/canvas-kit-styling';
import {checkIcon} from '@workday/canvas-system-icons-web';

import type {ParityCase} from '../fingerprint';

const marginStyles = createStyles({margin: 0});

const url = 'avatar.png';

const Interactive = ({disabled}: {disabled?: boolean}) => (
  <>
    <Pill disabled={disabled}>Plain text</Pill>
    <Pill disabled={disabled}>
      <Pill.Icon aria-label="Add user" />
      <Pill.Label>Icon</Pill.Label>
      <Pill.Count>30</Pill.Count>
    </Pill>
    <Pill disabled={disabled}>
      <Pill.Icon icon={checkIcon} aria-label="Checked" />
      <Pill.Label>Custom icon</Pill.Label>
    </Pill>
    <Pill disabled={disabled}>
      <Pill.Avatar name="Regina Skeltor" />
      <Pill.Label>Avatar without image</Pill.Label>
    </Pill>
  </>
);

const ReadOnly = ({disabled}: {disabled?: boolean}) => (
  <>
    <Pill variant="readOnly" disabled={disabled}>
      Read only
    </Pill>
    <Pill variant="readOnly" disabled={disabled} id="read-only" maxWidth="10rem">
      Read only with an id
    </Pill>
  </>
);

const Removable = ({disabled}: {disabled?: boolean}) => (
  <>
    <Pill variant="removable" disabled={disabled}>
      <Pill.Label>Removable</Pill.Label>
      <Pill.IconButton aria-label="Remove" />
    </Pill>
    <Pill variant="removable" disabled={disabled} maxWidth={120}>
      <Pill.Avatar name="Regina Skeltor" />
      <Pill.Label>Removable with avatar</Pill.Label>
      <Pill.IconButton icon={checkIcon} />
    </Pill>
  </>
);

export const cases: Record<string, ParityCase> = {
  interactive: () => {
    render(<Interactive />);
  },
  'interactive disabled': () => {
    render(<Interactive disabled />);
  },
  'read only': () => {
    render(<ReadOnly />);
  },
  'read only disabled': () => {
    render(<ReadOnly disabled />);
  },
  removable: () => {
    render(<Removable />);
  },
  'removable disabled': () => {
    render(<Removable disabled />);
  },
  'avatar image after load': () => {
    render(
      <Pill>
        <Pill.Avatar name="Regina Skeltor" url={url} />
        <Pill.Label>Regina Skeltor</Pill.Label>
      </Pill>
    );
    const image = document.querySelector('img');
    if (!image) {
      throw new Error('The case renders no image');
    }
    fireEvent.load(image);
  },
  'as another element': () => {
    render(
      <>
        <Pill as="a" href="#pill">
          <Pill.Label as="strong">Link</Pill.Label>
          <Pill.Count as="em">3</Pill.Count>
        </Pill>
        <Pill variant="readOnly" as="div">
          Read only div
        </Pill>
        <Pill variant="removable" as="div">
          <Pill.Icon as="i" aria-label="Add" />
          <Pill.Label>Removable div</Pill.Label>
          <Pill.IconButton as="div" aria-label="Remove" />
        </Pill>
      </>
    );
  },
  'consumer props': () => {
    render(
      <Pill variant="removable" id="pill" className="my-pill" cs={marginStyles}>
        <Pill.Avatar name="Regina Skeltor" className="my-avatar" cs={marginStyles} />
        <Pill.Icon aria-label="Add" className="my-icon" cs={marginStyles} />
        <Pill.Label className="my-label" cs={marginStyles}>
          Label
        </Pill.Label>
        <Pill.Count className="my-count" cs={marginStyles}>
          1
        </Pill.Count>
        <Pill.IconButton
          aria-label="Remove"
          className="my-button"
          cs={marginStyles}
          disabled
          type="button"
        />
      </Pill>
    );
  },
};
