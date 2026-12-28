import {renderHook} from '@testing-library/react';
import React from 'react';

import {CanvasThemeAttributeContext} from '@workday/canvas-kit-headless-react/common';
import {usePopupStack} from '@workday/canvas-kit-headless-react/popup';

const wrappers: HTMLElement[] = [];

const renderTarget = (html: string) => {
  const wrapper = document.createElement('div');
  wrapper.innerHTML = html;
  document.body.appendChild(wrapper);
  wrappers.push(wrapper);
  return wrapper;
};

describe('usePopupStack', () => {
  afterEach(() => {
    wrappers.splice(0).forEach(wrapper => wrapper.remove());
    document.documentElement.removeAttribute('data-theme');
  });

  describe('data-theme forwarding without a provider', () => {
    it('should forward data-theme from the closest themed ancestor of the target', () => {
      const wrapper = renderTarget('<div data-theme="dark"><button>Open</button></div>');
      const target = wrapper.querySelector('button')!;

      const {result} = renderHook(() => usePopupStack(undefined, target));

      expect(result.current.current).toHaveAttribute('data-theme', 'dark');
    });

    it('should forward data-theme from a target ref', () => {
      const wrapper = renderTarget('<div data-theme="dark"><button>Open</button></div>');
      const targetRef = {current: wrapper.querySelector('button')};

      const {result} = renderHook(() => usePopupStack(undefined, targetRef));

      expect(result.current.current).toHaveAttribute('data-theme', 'dark');
    });

    it('should use the nearest data-theme when themes are nested', () => {
      const wrapper = renderTarget(
        '<div data-theme="outer"><div data-theme="inner"><button>Open</button></div></div>'
      );
      const target = wrapper.querySelector('button')!;

      const {result} = renderHook(() => usePopupStack(undefined, target));

      expect(result.current.current).toHaveAttribute('data-theme', 'inner');
    });

    it('should fall back to the focused element when there is no target', () => {
      const wrapper = renderTarget('<div data-theme="dark"><button>Open</button></div>');
      wrapper.querySelector('button')!.focus();

      const {result} = renderHook(() => usePopupStack());

      expect(result.current.current).toHaveAttribute('data-theme', 'dark');
    });

    it('should not forward a data-theme set on the html element', () => {
      document.documentElement.setAttribute('data-theme', 'sana-canvas');
      const wrapper = renderTarget('<button>Open</button>');
      const target = wrapper.querySelector('button')!;

      const {result} = renderHook(() => usePopupStack(undefined, target));

      expect(result.current.current).not.toHaveAttribute('data-theme');
    });

    it('should not set data-theme when the target has no themed ancestor', () => {
      const wrapper = renderTarget('<button>Open</button>');
      const target = wrapper.querySelector('button')!;

      const {result} = renderHook(() => usePopupStack(undefined, target));

      expect(result.current.current).not.toHaveAttribute('data-theme');
    });

    it('should prefer the theme attribute context over the DOM', () => {
      const wrapper = renderTarget('<div data-theme="dark"><button>Open</button></div>');
      const target = wrapper.querySelector('button')!;

      const {result} = renderHook(() => usePopupStack(undefined, target), {
        wrapper: ({children}) => (
          <CanvasThemeAttributeContext.Provider value="sana-canvas">
            {children}
          </CanvasThemeAttributeContext.Provider>
        ),
      });

      expect(result.current.current).toHaveAttribute('data-theme', 'sana-canvas');
    });

    it('should update data-theme when the target changes', () => {
      const wrapper = renderTarget(
        '<div data-theme="dark"><button id="a">A</button></div><button id="b">B</button>'
      );
      const a = wrapper.querySelector<HTMLElement>('#a')!;
      const b = wrapper.querySelector<HTMLElement>('#b')!;

      const {result, rerender} = renderHook(({target}) => usePopupStack(undefined, target), {
        initialProps: {target: a},
      });
      expect(result.current.current).toHaveAttribute('data-theme', 'dark');

      rerender({target: b});

      expect(result.current.current).not.toHaveAttribute('data-theme');
    });
  });
});
