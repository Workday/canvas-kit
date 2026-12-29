import {render} from '@testing-library/react';
import {renderToString} from 'react-dom/server';

import {Svg} from '@workday/canvas-kit-headless-react/icon';
import {CanvasIconTypes, searchIcon} from '@workday/canvas-system-icons-web';

describe('Svg', () => {
  verifyComponent(Svg, {props: {src: searchIcon, type: CanvasIconTypes.System}});

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should render the icon SVG inside a span', () => {
    const {container} = render(<Svg src={searchIcon} type={CanvasIconTypes.System} />);

    expect(container.firstChild?.nodeName).toBe('SPAN');
    expect(container.firstChild).toContainHTML(searchIcon.svg);
  });

  it('should keep the icon semantics from the SVG markup', () => {
    const {container} = render(<Svg src={searchIcon} type={CanvasIconTypes.System} />);
    const svg = container.querySelector('svg');

    expect(svg).toHaveClass('wd-icon', 'wd-icon-search');
    expect(svg).toHaveAttribute('role', 'presentation');
    expect(svg).toHaveAttribute('focusable', 'false');
  });

  it('should log an error and render nothing when the icon type does not match', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    const {container} = render(<Svg src={searchIcon} type={CanvasIconTypes.Expressive} />);

    expect(consoleError).toHaveBeenCalledWith(
      'Icon type "system" does not match expected type "expressive"'
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('should log an error and render nothing when the icon is undefined', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    const {container} = render(<Svg src={undefined as any} type={CanvasIconTypes.System} />);

    expect(consoleError).toHaveBeenCalledWith(
      'Icon type "undefined" does not match expected type "system"'
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('should forward a className and render no styles', () => {
    const {container} = render(
      <Svg src={searchIcon} type={CanvasIconTypes.System} className="my-icon" />
    );

    expect(container.firstChild).toHaveAttribute('class', 'my-icon');
    expect(container.firstChild).not.toHaveAttribute('style');
  });

  it('should ignore dangerouslySetInnerHTML, render the icon and warn once', () => {
    const consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const element = (
      <Svg
        src={searchIcon}
        type={CanvasIconTypes.System}
        dangerouslySetInnerHTML={{__html: '<b>injected</b>'}}
      />
    );

    const {container, rerender} = render(element);
    rerender(element);

    expect(container.querySelector('svg')).toHaveClass('wd-icon-search');
    expect(container.querySelector('b')).toBeNull();
    expect(renderToString(element)).not.toContain('injected');
    expect(consoleWarn).toHaveBeenCalledTimes(1);
    expect(consoleWarn).toHaveBeenCalledWith(
      'Svg ignored `dangerouslySetInnerHTML`. It only renders the icon passed as `src`.'
    );
  });

  it('should render on a server without crashing', () => {
    expect(() =>
      renderToString(<Svg src={searchIcon} type={CanvasIconTypes.System} />)
    ).not.toThrow();
  });
});

describe('Svg with untrusted markup', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should not create event handlers or scripts', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const src = {...searchIcon, svg: '<svg onload="x()"><script>x()</script></svg>'};

    const {container} = render(<Svg src={src} type={CanvasIconTypes.System} />);

    expect(container.querySelector('svg')).not.toHaveAttribute('onload');
    expect(container.querySelector('script')).toBeNull();
  });

  it('should render the icon when children are passed', () => {
    const {container} = render(
      <Svg src={searchIcon} type={CanvasIconTypes.System}>
        text
      </Svg>
    );

    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(container).not.toHaveTextContent('text');
  });
});
