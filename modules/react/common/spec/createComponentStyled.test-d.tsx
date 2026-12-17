import styled from '@emotion/styled';
import {expectTypeOf} from 'expect-type';
import React from 'react';

import {createComponent} from '@workday/canvas-kit-react/common';

describe('createComponent', () => {
  it('should extract the correct ref of a styled component', () => {
    const StyledComponent = styled('button')({});
    const Component = createComponent(StyledComponent)({
      Component(props, ref, Element) {
        expectTypeOf(ref).toEqualTypeOf<React.Ref<HTMLButtonElement>>();

        return null;
      },
    });
  });
});
