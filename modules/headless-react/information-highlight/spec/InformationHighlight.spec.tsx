import {render, screen} from '@testing-library/react';

import {
  InformationHighlight,
  useInformationHighlightModel,
} from '@workday/canvas-kit-headless-react/information-highlight';
import {infoIcon} from '@workday/canvas-system-icons-web';

const renderHighlight = (props: {variant?: 'default' | 'informational' | 'caution' | 'critical'}) =>
  render(
    <InformationHighlight data-testid="highlight" {...props}>
      <InformationHighlight.Icon />
      <InformationHighlight.Heading>Heading</InformationHighlight.Heading>
      <InformationHighlight.Body>Body</InformationHighlight.Body>
      <InformationHighlight.Link href="#link">Link</InformationHighlight.Link>
    </InformationHighlight>
  );

describe('InformationHighlight', () => {
  verifyComponent(InformationHighlight, {});

  describe('InformationHighlight.Heading', () => {
    verifyComponent(InformationHighlight.Heading, {modelFn: useInformationHighlightModel});
  });

  describe('InformationHighlight.Body', () => {
    verifyComponent(InformationHighlight.Body, {modelFn: useInformationHighlightModel});
  });

  describe('InformationHighlight.Link', () => {
    verifyComponent(InformationHighlight.Link, {modelFn: useInformationHighlightModel});
  });

  it('should render a section with a heading, body and link', () => {
    renderHighlight({});

    expect(screen.getByTestId('highlight').tagName).toBe('SECTION');
    expect(screen.getByRole('heading', {level: 3, name: 'Heading'})).toHaveAttribute(
      'data-part',
      'information-highlight-heading'
    );
    expect(screen.getByText('Body')).toHaveAttribute('data-part', 'information-highlight-body');
    expect(screen.getByRole('link', {name: 'Link'})).toHaveAttribute(
      'data-part',
      'information-highlight-link'
    );
  });

  it.each([
    ['default', 'wd-icon-layers'],
    ['informational', 'wd-icon-info'],
    ['caution', 'wd-icon-exclamation-triangle'],
    ['critical', 'wd-icon-exclamation-circle'],
  ] as const)('should show the %s icon for the %s variant', (variant, iconClass) => {
    renderHighlight({variant});
    const icon = screen
      .getByTestId('highlight')
      .querySelector('[data-part="information-highlight-icon"]');

    expect(icon?.querySelector('svg')).toHaveClass(iconClass);
  });

  it('should show the icon passed to `icon`', () => {
    render(
      <InformationHighlight data-testid="highlight">
        <InformationHighlight.Icon icon={infoIcon} />
      </InformationHighlight>
    );

    expect(screen.getByTestId('highlight').querySelector('svg')).toHaveClass('wd-icon-info');
  });

  it('should forward a className to each part and render no styles', () => {
    render(
      <InformationHighlight data-testid="highlight" className="my-highlight">
        <InformationHighlight.Icon className="my-icon" />
        <InformationHighlight.Heading className="my-heading">Heading</InformationHighlight.Heading>
        <InformationHighlight.Body className="my-body">Body</InformationHighlight.Body>
        <InformationHighlight.Link className="my-link" href="#link">
          Link
        </InformationHighlight.Link>
      </InformationHighlight>
    );
    const highlight = screen.getByTestId('highlight');
    const parts = Array.from(highlight.children);

    expect(highlight).toHaveAttribute('class', 'my-highlight');
    expect(parts.map(part => part.getAttribute('class'))).toEqual([
      'my-icon',
      'my-heading',
      'my-body',
      'my-link',
    ]);
    [highlight, ...parts].forEach(element => {
      expect(element).not.toHaveAttribute('style');
    });
  });
});
