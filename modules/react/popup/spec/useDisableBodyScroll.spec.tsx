import {renderHook} from '@testing-library/react';

import {useDisableBodyScroll, usePopupModel} from '@workday/canvas-kit-react/popup';

describe('useDisableBodyScroll', () => {
  it('should disable body scroll with a class instead of an inline style', () => {
    renderHook(() => {
      const model = usePopupModel({initialVisibility: 'visible'});
      useDisableBodyScroll(model);
    });

    expect(document.body.classList.length).toBe(1);
    expect(document.body.style.getPropertyValue('overflow')).toBe('');
  });
});
