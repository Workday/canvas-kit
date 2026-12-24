import {render, screen} from '@testing-library/react';
import * as React from 'react';

import {Pill} from '@workday/canvas-kit-react/pill';

describe('Pill', () => {
  describe('when read only', () => {
    it('should wrap plain text in a label', () => {
      render(
        <Pill variant="readOnly" id="pill">
          Shoes
        </Pill>
      );

      expect(screen.getByText('Shoes')).toHaveAttribute('id', 'label-pill');
    });

    it('should not wrap a `Pill.Label` in another label', () => {
      const {container} = render(
        <Pill variant="readOnly" id="pill">
          <Pill.Label>Shoes</Pill.Label>
        </Pill>
      );

      expect(container.querySelectorAll('[id="label-pill"]')).toHaveLength(1);
      expect(screen.getByText('Shoes').parentElement).toHaveAttribute('id', 'pill');
    });
  });
});
