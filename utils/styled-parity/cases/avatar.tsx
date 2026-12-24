import {fireEvent, render} from '@testing-library/react';
import * as React from 'react';

import {Avatar, BaseAvatar} from '@workday/canvas-kit-react/avatar';
import {createStyles} from '@workday/canvas-kit-styling';

import type {ParityCase} from '../fingerprint';

const marginStyles = createStyles({margin: 0});

const url = 'avatar.png';

const fireOnImage = (event: 'load' | 'error') => {
  const image = document.querySelector('img');
  if (!image) {
    throw new Error('The case renders no image');
  }
  fireEvent[event](image);
};

export const cases: Record<string, ParityCase> = {
  initials: () => {
    render(
      <>
        <Avatar name="John Doe" />
        <Avatar name="John" preferredInitials="JZ" isDecorative variant="amber" size="small" />
        <Avatar name="" />
        <Avatar name="John Doe" size="3rem" />
        <Avatar name="John Doe" as="button" aria-label="Profile" />
      </>
    );
  },
  'consumer props': () => {
    render(
      <Avatar
        name="John Doe"
        id="avatar"
        className="my-avatar"
        cs={marginStyles}
        style={{margin: 1}}
        data-testid="avatar"
      />
    );
  },
  'image before load': () => {
    render(<Avatar name="John Doe" url={url} />);
  },
  'decorative image before load': () => {
    render(<Avatar name="John Doe" url={url} isDecorative objectFit="cover" />);
  },
  'image after load': () => {
    render(<Avatar name="John Doe" url={url} />);
    fireOnImage('load');
  },
  'decorative image after load': () => {
    render(<Avatar name="John Doe" url={url} isDecorative objectFit="none" />);
    fireOnImage('load');
  },
  'failed image': () => {
    render(<Avatar name="John Doe" url={url} />);
    fireOnImage('error');
  },
  'image without a name': () => {
    render(<Avatar name="" url={url} />);
  },
  'base avatar': () => {
    render(
      <BaseAvatar variant="teal" size="large">
        <BaseAvatar.Image src={url} alt="John Doe" />
        <BaseAvatar.Name name="John Doe" />
        <BaseAvatar.Name name="John Doe" preferredInitials="Z" />
      </BaseAvatar>
    );
  },
};
