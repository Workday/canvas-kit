import {fireEvent, isInaccessible, render, screen} from '@testing-library/react';
import React from 'react';

import {
  Avatar,
  AvatarImage,
  AvatarName,
  getInitialsFromName,
} from '@workday/canvas-kit-headless-react/avatar';

describe('getInitialsFromName', () => {
  it.each([
    ['John Doe', 'JD'],
    ['John', 'J'],
    ['John Doe Mee', 'JM'],
    ['  John   Doe  ', 'JD'],
    ['', ''],
  ])('should return the initials of %j', (name, initials) => {
    expect(getInitialsFromName(name)).toBe(initials);
  });
});

describe('Avatar', () => {
  verifyComponent(Avatar, {props: {name: 'John Doe'}});

  describe('AvatarImage', () => {
    verifyComponent(AvatarImage, {});
  });

  describe('AvatarName', () => {
    verifyComponent(AvatarName, {props: {name: 'John Doe'}});
  });

  it('should show the initials and no image without a url', () => {
    const {container} = render(<Avatar name="John Doe" />);

    expect(screen.getByText('JD')).toHaveAttribute('data-part', 'avatar-name');
    expect(container.querySelector('img')).not.toBeInTheDocument();
  });

  it('should show the preferred initials', () => {
    render(<Avatar name="John Doe" preferredInitials="Z" />);

    expect(screen.getByText('Z')).toBeInTheDocument();
  });

  it('should keep the initials until the image has loaded', () => {
    render(<Avatar name="John Doe" url="/avatar.png" />);
    const image = screen.getByRole('img', {name: 'John Doe'});

    expect(image).toHaveAttribute('data-part', 'avatar-image');
    expect(image).toHaveAttribute('src', '/avatar.png');
    expect(screen.getByText('JD')).toBeInTheDocument();

    fireEvent.load(image);

    expect(screen.queryByText('JD')).not.toBeInTheDocument();
  });

  it('should have `data-loaded` only while the image at `url` has loaded', () => {
    const {container, rerender} = render(<Avatar name="John Doe" url="/first.png" />);
    expect(container.firstChild).not.toHaveAttribute('data-loaded');

    fireEvent.load(screen.getByRole('img'));
    expect(container.firstChild).toHaveAttribute('data-loaded', '');

    rerender(<Avatar name="John Doe" url="/second.png" />);
    expect(container.firstChild).not.toHaveAttribute('data-loaded');
  });

  it('should keep the initials when the image fails to load', () => {
    render(<Avatar name="John Doe" url="/avatar.png" />);

    fireEvent.error(screen.getByRole('img'));

    expect(screen.getByText('JD')).toBeInTheDocument();
  });

  it('should show the initials again until a new url has loaded', () => {
    const {rerender} = render(<Avatar name="John Doe" url="/first.png" />);
    fireEvent.load(screen.getByRole('img'));

    rerender(<Avatar name="John Doe" url="/second.png" />);
    expect(screen.getByText('JD')).toBeInTheDocument();

    fireEvent.load(screen.getByRole('img'));
    expect(screen.queryByText('JD')).not.toBeInTheDocument();
  });

  it('should hide a decorative image and initials from assistive technology', () => {
    const {container} = render(<Avatar name="John Doe" url="/avatar.png" isDecorative />);
    const image = container.querySelector('img')!;

    expect(image).not.toHaveAttribute('alt');
    expect(isInaccessible(image)).toBe(true);
    expect(isInaccessible(screen.getByText('JD'))).toBe(true);
  });

  it('should forward a className to the avatar, image and initials', () => {
    const {container} = render(
      <>
        <Avatar name="John Doe" className="my-avatar" />
        <AvatarImage className="my-image" />
        <AvatarName name="John Doe" className="my-name" />
      </>
    );
    const [avatar, image, name] = Array.from(container.children);

    expect(avatar).toHaveAttribute('class', 'my-avatar');
    expect(image).toHaveAttribute('class', 'my-image');
    expect(name).toHaveAttribute('class', 'my-name');
  });

  it('should render no styles or classes', () => {
    const {container} = render(<Avatar name="John Doe" url="/avatar.png" />);

    expect(container.querySelector('[class], [style]')).not.toBeInTheDocument();
  });
});
