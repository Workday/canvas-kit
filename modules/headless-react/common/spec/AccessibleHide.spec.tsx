import {render, screen} from '@testing-library/react';
import React from 'react';

import {AccessibleHide, accessibleHide} from '../lib/AccessibleHide';

describe('AccessibleHide', () => {
  verifyComponent(AccessibleHide, {});

  it('should apply the hiding styles inline', () => {
    render(<AccessibleHide>Hidden text</AccessibleHide>);

    expect(screen.getByText('Hidden text')).toHaveStyle({
      position: 'absolute',
      overflow: 'hidden',
      whiteSpace: 'nowrap',
      width: '1px',
      height: '1px',
      margin: '-1px',
    });
  });

  it('should merge the consumer style with the hiding styles', () => {
    render(<AccessibleHide style={{top: '4px'}}>Hidden text</AccessibleHide>);

    expect(screen.getByText('Hidden text')).toHaveStyle({top: '4px', position: 'absolute'});
  });

  it('should let the consumer style override the hiding styles', () => {
    render(<AccessibleHide style={{position: 'relative'}}>Hidden text</AccessibleHide>);

    expect(screen.getByText('Hidden text')).toHaveStyle({position: 'relative', width: '1px'});
  });

  it('should render the element passed to the `as` prop', () => {
    render(<AccessibleHide as="span">Hidden text</AccessibleHide>);

    expect(screen.getByText('Hidden text').tagName).toBe('SPAN');
  });

  it('should export the hiding styles as a plain object', () => {
    expect(accessibleHide).toMatchObject({position: 'absolute', width: '1px', height: '1px'});
  });
});
