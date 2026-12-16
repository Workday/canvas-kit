import {fireEvent, render, screen} from '@testing-library/react';
import React from 'react';

import {px2rem} from '@workday/canvas-kit-styling';

import {Select} from '../lib/Select';

describe('Select', () => {
  const cb = vi.fn();

  const role = 'combobox';

  afterEach(() => {
    cb.mockReset();
  });

  it('ignores typeahead until dynamic items are available', () => {
    const renderSelect = (items: string[]) => (
      <Select items={items}>
        <Select.Input id="contact-select" />
        <Select.Popper>
          <Select.Card>
            <Select.List>{item => <Select.Item>{item}</Select.Item>}</Select.List>
          </Select.Card>
        </Select.Popper>
      </Select>
    );
    const {rerender} = render(renderSelect([]));

    fireEvent.keyDown(screen.getByRole(role), {key: 'j'});
    expect(screen.getByRole(role)).toHaveValue('');

    rerender(renderSelect(['John Wick']));
    fireEvent.keyDown(screen.getByRole(role), {key: 'j'});
    expect(screen.getByRole(role)).toHaveValue('John Wick');
  });

  describe('when rendered with a single child', () => {
    it('should not throw an error', () => {
      render(
        <Select items={['Foo']} initialVisibility="visible">
          <Select.Input id="contact-select" />
          <Select.Popper>
            <Select.Card cs={{maxHeight: px2rem(200)}}>
              <Select.List>
                {item => {
                  return <Select.Item>{item}</Select.Item>;
                }}
              </Select.List>
            </Select.Card>
          </Select.Popper>
        </Select>
      );
      expect(screen.getAllByRole('option')).toHaveLength(1);
    });

    it('should render in React Strict Mode', () => {
      render(
        <React.StrictMode>
          <Select items={['Foo']} initialVisibility="visible">
            <Select.Input id="contact-select" />
            <Select.Popper>
              <Select.Card cs={{maxHeight: px2rem(200)}}>
                <Select.List>
                  {item => {
                    return <Select.Item>{item}</Select.Item>;
                  }}
                </Select.List>
              </Select.Card>
            </Select.Popper>
          </Select>
        </React.StrictMode>
      );
    });
  });

  describe('when rendered with disabled attribute', () => {
    it('should render a disabled select', () => {
      render(
        <Select items={['Foo']}>
          <Select.Input disabled id="contact-select" />
          <Select.Popper>
            <Select.Card cs={{maxHeight: px2rem(200)}}>
              <Select.List>
                {item => {
                  return <Select.Item>{item}</Select.Item>;
                }}
              </Select.List>
            </Select.Card>
          </Select.Popper>
        </Select>
      );
      expect(screen.getByRole(role)).toHaveProperty('disabled', true);
    });
  });

  describe('when rendered with a value', () => {
    it('it should render a select whose selected option matches value', () => {
      const selectedValue = 'Foo';
      render(
        <Select items={['Foo']} initialSelectedIds={['Foo']}>
          <Select.Input id="contact-select" />
          <Select.Popper>
            <Select.Card cs={{maxHeight: px2rem(200)}}>
              <Select.List>
                {item => {
                  return <Select.Item>{item}</Select.Item>;
                }}
              </Select.List>
            </Select.Card>
          </Select.Popper>
        </Select>
      );
      expect(screen.getAllByDisplayValue(selectedValue)[0]).toBeDefined();
    });
  });
});
