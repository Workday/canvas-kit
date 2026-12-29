import {render} from '@testing-library/react';

import {CanvasIconTypes, searchIcon} from '@workday/canvas-system-icons-web';

import {Svg} from '../lib/Svg';

describe('Icon component', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('Mismatched icon types catches error and returns null', () => {
    const consoleErrorSpy = vi.spyOn(global.console, 'error');
    render(<Svg src={searchIcon as any} type={CanvasIconTypes.Expressive} />);

    expect(consoleErrorSpy).toHaveBeenCalled();
  });

  test('SVG is rendered inside the element', () => {
    const {container} = render(<Svg src={searchIcon} type={CanvasIconTypes.System} />);

    // container is not a semantic element
    expect(container.firstChild).toContainHTML('<svg');
  });

  test('SVG is rendered inside the element passed to `as`', () => {
    const {container} = render(<Svg as="i" src={searchIcon} type={CanvasIconTypes.System} />);

    expect(container.querySelector('i > svg')).toBeInTheDocument();
  });

  it('should ignore dangerouslySetInnerHTML and render the icon', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});

    const {container} = render(
      <Svg
        src={searchIcon}
        type={CanvasIconTypes.System}
        dangerouslySetInnerHTML={{__html: '<b>injected</b>'}}
      />
    );

    expect(container.querySelector('svg')).toHaveClass('wd-icon-search');
    expect(container.querySelector('b')).toBeNull();
  });
});
