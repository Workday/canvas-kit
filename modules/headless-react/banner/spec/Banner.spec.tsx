import {render, screen} from '@testing-library/react';
import React from 'react';

import {Banner, useBannerModel} from '@workday/canvas-kit-headless-react/banner';
import {infoIcon} from '@workday/canvas-system-icons-web';

describe('Banner', () => {
  verifyComponent(Banner, {});

  describe('Banner.Label', () => {
    verifyComponent(Banner.Label, {modelFn: useBannerModel, props: {children: 'Label'}});
  });

  describe('Banner.ActionText', () => {
    verifyComponent(Banner.ActionText, {modelFn: useBannerModel, props: {}});
  });

  it('should render a button', () => {
    render(
      <Banner>
        <Banner.Label>3 Warnings</Banner.Label>
      </Banner>
    );

    expect(screen.getByRole('button', {name: '3 Warnings'})).toBeInTheDocument();
  });

  it('should give the label and action text ids built from the model id', () => {
    render(
      <Banner id="banner">
        <Banner.Label>3 Warnings</Banner.Label>
        <Banner.ActionText />
      </Banner>
    );

    expect(screen.getByText('3 Warnings')).toHaveAttribute('id', 'label-banner');
    expect(screen.getByText('View All')).toHaveAttribute('id', 'action-banner');
  });

  it('should render the action text children instead of the default', () => {
    render(
      <Banner>
        <Banner.ActionText>Show details</Banner.ActionText>
      </Banner>
    );

    expect(screen.getByText('Show details')).toBeInTheDocument();
    expect(screen.queryByText('View All')).not.toBeInTheDocument();
  });

  it('should show the warning icon by default', () => {
    render(
      <Banner>
        <Banner.Icon />
      </Banner>
    );
    const icon = screen.getByRole('button').firstElementChild;

    expect(icon).toHaveAttribute('data-part', 'exclamation-triangle-icon');
    expect(icon?.querySelector('svg')).toHaveClass('wd-icon-exclamation-triangle');
  });

  it('should show the error icon when the banner has an error', () => {
    render(
      <Banner hasError>
        <Banner.Icon />
      </Banner>
    );
    const icon = screen.getByRole('button').firstElementChild;

    expect(icon).toHaveAttribute('data-part', 'exclamation-circle-icon');
    expect(icon?.querySelector('svg')).toHaveClass('wd-icon-exclamation-circle');
  });

  it('should show the icon passed to `icon`', () => {
    render(
      <Banner>
        <Banner.Icon icon={infoIcon} />
      </Banner>
    );

    expect(screen.getByRole('button').querySelector('svg')).toHaveClass('wd-icon-info');
  });

  it('should render the icon component passed to `as`', () => {
    const MyIcon = React.forwardRef<HTMLElement, {icon: {name: string}}>(({icon}, ref) => (
      <i ref={ref} data-testid="my-icon" data-icon={icon.name} />
    ));
    render(
      <Banner>
        <Banner.Icon as={MyIcon} />
      </Banner>
    );

    expect(screen.getByTestId('my-icon')).toHaveAttribute('data-icon', 'exclamation-triangle');
  });

  it('should forward a className to each part and render no styles', () => {
    render(
      <Banner className="my-banner">
        <Banner.Icon className="my-icon" />
        <Banner.Label className="my-label">3 Warnings</Banner.Label>
        <Banner.ActionText className="my-action" />
      </Banner>
    );
    const banner = screen.getByRole('button');
    const [icon, label, action] = Array.from(banner.children);

    expect(banner).toHaveAttribute('class', 'my-banner');
    expect(icon).toHaveAttribute('class', 'my-icon');
    expect(label).toHaveAttribute('class', 'my-label');
    expect(action).toHaveAttribute('class', 'my-action');
    [banner, icon, label, action].forEach(element => {
      expect(element).not.toHaveAttribute('style');
    });
  });
});
