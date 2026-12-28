import {act, renderHook} from '@testing-library/react';

import {useDisableBodyScroll, usePopupModel} from '@workday/canvas-kit-headless-react/popup';

const renderDisableBodyScroll = () =>
  renderHook(() => {
    const model = usePopupModel({initialVisibility: 'visible'});
    useDisableBodyScroll(model);
    return model;
  });

describe('useDisableBodyScroll', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.body.style.removeProperty('overflow');
  });

  it('should set an important inline overflow: hidden on the body while visible', () => {
    // jsdom drops the priority of `overflow`, so assert the call instead of reading it back.
    const setProperty = vi.spyOn(document.body.style, 'setProperty');

    renderDisableBodyScroll();

    expect(setProperty).toHaveBeenCalledWith('overflow', 'hidden', 'important');
    expect(document.body.style.getPropertyValue('overflow')).toBe('hidden');
  });

  it('should remove the inline overflow when the popup is hidden', () => {
    const {result} = renderDisableBodyScroll();

    act(() => {
      result.current.events.hide();
    });

    expect(document.body.style.getPropertyValue('overflow')).toBe('');
  });

  it("should restore the body's previous inline overflow when the popup is hidden", () => {
    document.body.style.setProperty('overflow', 'scroll');
    const {result} = renderDisableBodyScroll();

    act(() => {
      result.current.events.hide();
    });

    expect(document.body.style.getPropertyValue('overflow')).toBe('scroll');
  });

  it('should not add a class to the body', () => {
    renderDisableBodyScroll();

    expect(document.body.className).toBe('');
  });
});
