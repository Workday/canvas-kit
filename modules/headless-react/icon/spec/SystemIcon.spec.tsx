import {render} from '@testing-library/react';
import {renderToString} from 'react-dom/server';

import {SystemIcon} from '@workday/canvas-kit-headless-react/icon';
import {searchIcon} from '@workday/canvas-system-icons-web';

describe('SystemIcon', () => {
  verifyComponent(SystemIcon, {props: {icon: searchIcon}});

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should render the system icon SVG', () => {
    const {container} = render(<SystemIcon icon={searchIcon} />);

    expect(container.querySelector('svg')).toHaveClass('wd-icon-search');
  });

  it('should render nothing for an icon that is not a system icon', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const expressiveIcon = {...searchIcon, type: 'expressive'};

    const {container} = render(<SystemIcon icon={expressiveIcon as any} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('should not let other props override the icon or its type', () => {
    const overrides = {src: {...searchIcon, type: 'expressive', svg: '<b />'}, type: 'expressive'};

    const {container} = render(<SystemIcon icon={searchIcon} {...(overrides as any)} />);

    expect(container.querySelector('svg')).toHaveClass('wd-icon-search');
  });

  it('should ignore dangerouslySetInnerHTML and render the icon', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});

    const {container} = render(
      <SystemIcon icon={searchIcon} dangerouslySetInnerHTML={{__html: '<b>injected</b>'}} />
    );

    expect(container.querySelector('svg')).toHaveClass('wd-icon-search');
    expect(container.querySelector('b')).toBeNull();
  });

  it('should forward a className and render no styles', () => {
    const {container} = render(<SystemIcon icon={searchIcon} className="my-icon" />);

    expect(container.firstChild).toHaveAttribute('class', 'my-icon');
    expect(container.firstChild).not.toHaveAttribute('style');
  });

  it('should render on a server without crashing', () => {
    expect(() => renderToString(<SystemIcon icon={searchIcon} />)).not.toThrow();
  });
});
