// `focus-ring.css` from canvas-kit-headless-react, in a real browser. The fixture is plain markup
// with the attributes headless components emit, and no focus styles of its own.
import * as React from 'react';

import {emulateForcedColors} from '../helpers/forcedColors';

const outerColor = 'oklch(0.6023 0.2032 255.68)';
const haloColor = 'oklch(1 0 0)';

const fixtureCss = `
  .hidden-input { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); }
  .indicator { display: inline-block; width: 20px; height: 20px; border: 2px solid #374151; }
`;

const fruits = ['Apple', 'Banana', 'Cherry'];

const HiddenInput = ({
  type,
  indicator,
  indicatorClassName = '',
  checked,
}: {
  type: 'checkbox' | 'radio';
  indicator: 'before' | 'after';
  indicatorClassName?: string;
  checked?: boolean;
}) => {
  const box = (
    <span
      aria-hidden
      className={`indicator ${indicatorClassName}`}
      data-part={`${type}-indicator`}
    />
  );
  return (
    <label>
      {indicator === 'before' && box}
      <input type={type} className="hidden-input" defaultChecked={checked} />
      {indicator === 'after' && box}
      {type}
    </label>
  );
};

/** A combobox-shaped list: DOM focus stays on the input and `data-focus` marks the cursor. */
const VirtualFocusList = () => {
  const [cursor, setCursor] = React.useState(-1);
  return (
    <div>
      <input
        role="combobox"
        aria-label="Fruit"
        aria-expanded
        aria-controls="fruits"
        aria-activedescendant={cursor < 0 ? undefined : fruits[cursor]}
        onKeyDown={event => {
          if (event.key === 'ArrowDown') {
            setCursor((cursor + 1) % fruits.length);
          }
        }}
      />
      <ul id="fruits" role="listbox" aria-label="Fruits">
        {fruits.map((fruit, index) => (
          <li
            key={fruit}
            id={fruit}
            role="option"
            aria-selected={false}
            data-focus={index === cursor ? '' : undefined}
          >
            {fruit}
          </li>
        ))}
      </ul>
    </div>
  );
};

const Fixture = () => (
  <>
    <button>Start</button>
    <button>Save</button>
    <HiddenInput type="checkbox" indicator="after" />
    <HiddenInput type="radio" indicator="before" />
    <div role="menu" aria-label="Actions">
      <button role="menuitem">Rename</button>
    </div>
    <VirtualFocusList />
  </>
);

/** Mounts `children` after the given stylesheets, in order, as a consumer's imports would load. */
const mountWithStyles = (styles: string[], children: React.ReactNode = <Fixture />) => {
  cy.mount(
    <div>
      {[fixtureCss, ...styles].map((css, index) => (
        <style key={index}>{css}</style>
      ))}
      {children}
    </div>
  );
};

const button = (name: string) => cy.findByRole('button', {name});
const indicator = (type: 'checkbox' | 'radio') => cy.get(`[data-part="${type}-indicator"]`);

/** Moves keyboard focus from the Start button with real Tab presses. */
const tabFromStart = (presses: number) => {
  button('Start').focus();
  Cypress._.times(presses, () => cy.realPress('Tab'));
};
const tabTo = {save: 1, checkbox: 2, radio: 3, menuItem: 4, combobox: 5};

const ringedOption = () => {
  tabFromStart(tabTo.combobox);
  cy.realPress('ArrowDown');
  return cy.findByRole('option', {name: 'Apple'}).should('have.attr', 'data-focus');
};

const shouldHaveRing = (
  subject: Cypress.Chainable<JQuery<HTMLElement>>,
  {offset = '2px', boxShadow = `${haloColor} 0px 0px 0px 2px`} = {}
) =>
  subject
    .should('have.css', 'outline-style', 'solid')
    .and('have.css', 'outline-width', '2px')
    .and('have.css', 'outline-color', outerColor)
    .and('have.css', 'outline-offset', offset)
    .and('have.css', 'box-shadow', boxShadow);

const itemRing = {offset: '-2px', boxShadow: `${haloColor} 0px 0px 0px 4px inset`};

const shouldHaveNoRing = (subject: Cypress.Chainable<JQuery<HTMLElement>>) =>
  subject.should('have.css', 'outline-style', 'none').and('have.css', 'box-shadow', 'none');

describe('Headless focus-ring.css', () => {
  let ringCss: string;

  before(() => {
    cy.readFile('modules/headless-react/focus-ring.css').then(css => {
      ringCss = css;
    });
  });

  context('given the file is loaded', () => {
    beforeEach(() => {
      mountWithStyles([ringCss]);
    });

    it('should not have any axe errors', () => {
      cy.checkA11y();
    });

    context('when tabbing to a button', () => {
      beforeEach(() => {
        tabFromStart(tabTo.save);
      });

      it('should ring the button', () => {
        shouldHaveRing(button('Save').should('have.focus'));
      });

      it('should not have any axe errors', () => {
        cy.checkA11y();
      });
    });

    context('when clicking a button with the mouse', () => {
      beforeEach(() => {
        button('Save').realClick();
      });

      it('should not ring the button', () => {
        shouldHaveNoRing(button('Save').should('have.focus'));
      });
    });

    context('when tabbing to a visually hidden checkbox', () => {
      beforeEach(() => {
        tabFromStart(tabTo.checkbox);
      });

      it('should ring the indicator after the input', () => {
        cy.findByRole('checkbox').should('have.focus');
        shouldHaveRing(indicator('checkbox'));
        shouldHaveNoRing(indicator('radio'));
      });
    });

    context('when tabbing to a visually hidden radio', () => {
      beforeEach(() => {
        tabFromStart(tabTo.radio);
      });

      it('should ring the indicator before the input', () => {
        cy.findByRole('radio').should('have.focus');
        shouldHaveRing(indicator('radio'));
        shouldHaveNoRing(indicator('checkbox'));
      });
    });

    context('when tabbing to a menu item', () => {
      beforeEach(() => {
        tabFromStart(tabTo.menuItem);
      });

      it('should draw the ring inside the item', () => {
        shouldHaveRing(cy.findByRole('menuitem').should('have.focus'), itemRing);
      });
    });

    context('when arrowing through a virtual focus list', () => {
      beforeEach(() => {
        ringedOption();
      });

      it('should ring the option marked data-focus', () => {
        cy.findByRole('combobox').should('have.focus');
        shouldHaveRing(cy.findByRole('option', {name: 'Apple'}), itemRing);
        shouldHaveNoRing(cy.findByRole('option', {name: 'Banana'}));
      });

      it('should not have any axe errors', () => {
        cy.checkA11y();
      });
    });
  });

  context('given a consumer styles the ring', () => {
    // Unlayered, with no !important
    const consumerCss = `
      .dashed:focus-visible { outline: 4px dashed rgb(200, 0, 0); box-shadow: none; }
      .red-indicator { outline-color: rgb(200, 0, 0); }
      [role='option'] { outline-color: rgb(200, 0, 0); }
      .themed { --wdt-focus-ring-outer: rgb(0, 128, 0); --wdt-focus-ring-inner: rgb(0, 0, 0); }
    `;

    beforeEach(() => {
      mountWithStyles(
        [ringCss, consumerCss],
        <>
          <button>Start</button>
          <button className="dashed">Dashed</button>
          <HiddenInput type="checkbox" indicator="after" indicatorClassName="red-indicator" />
          <div className="themed">
            <button>Themed</button>
          </div>
          <VirtualFocusList />
        </>
      );
    });

    it('should not have any axe errors', () => {
      cy.checkA11y();
    });

    it('should apply a CSS class over the ring', () => {
      tabFromStart(1);
      button('Dashed')
        .should('have.focus')
        .and('have.css', 'outline-style', 'dashed')
        .and('have.css', 'outline-width', '4px')
        .and('have.css', 'outline-color', 'rgb(200, 0, 0)')
        .and('have.css', 'box-shadow', 'none');
    });

    it('should apply a CSS class to a ringed indicator', () => {
      tabFromStart(2);
      indicator('checkbox').should('have.css', 'outline-color', 'rgb(200, 0, 0)');
    });

    it('should use the --wdt- color variables', () => {
      tabFromStart(3);
      button('Themed')
        .should('have.focus')
        .and('have.css', 'outline-color', 'rgb(0, 128, 0)')
        .and('have.css', 'box-shadow', 'rgb(0, 0, 0) 0px 0px 0px 2px');
    });

    it('should apply a plain rule to a virtual focus option', () => {
      tabFromStart(4);
      cy.realPress('ArrowDown');
      cy.findByRole('option', {name: 'Apple'}).should(
        'have.css',
        'outline-color',
        'rgb(200, 0, 0)'
      );
    });
  });

  // A stand-in for Tailwind v4, so the browser resolves the same cascade without the dependency:
  // its layers, its `outline-none` utility, and its base reset. The real reset matches
  // `:-moz-focusring`, which only Firefox knows, so this one uses `:focus-visible`.
  context('given Tailwind v4 cascade layers', () => {
    const tailwindCss = `
      @layer theme, base, components, utilities;
      @layer base { :focus-visible:where(:not(iframe)) { outline: auto; } }
      @layer utilities { .outline-none { outline-style: none; } }
    `;
    const layerOrder = '@layer theme, base, canvas-headless, components, utilities;';

    const imports = [
      {
        name: 'the layer order is declared and the file is imported before Tailwind',
        styles: () => [layerOrder, ringCss, tailwindCss],
        ringStyle: 'solid',
        utilityWins: true,
      },
      {
        name: 'the file is imported before Tailwind',
        styles: () => [ringCss, tailwindCss],
        ringStyle: 'auto',
        utilityWins: true,
      },
      {
        name: 'the file is imported after Tailwind with layer(base)',
        styles: () => [tailwindCss, `@layer base { ${ringCss} }`],
        ringStyle: 'auto',
        utilityWins: true,
      },
      {
        name: 'the file is imported after Tailwind',
        styles: () => [tailwindCss, ringCss],
        ringStyle: 'solid',
        utilityWins: false,
      },
    ];

    imports.forEach(({name, styles, ringStyle, utilityWins}) => {
      context(`when ${name}`, () => {
        beforeEach(() => {
          // Layer order lasts only while the styles that declare it are mounted, so each case
          // mounts its own.
          mountWithStyles(
            styles(),
            <>
              <button>Start</button>
              <button>Save</button>
              <button className="outline-none">Quiet</button>
            </>
          );
          tabFromStart(1);
        });

        it(`should give a button the ${ringStyle} outline`, () => {
          button('Save').should('have.focus').and('have.css', 'outline-style', ringStyle);
        });

        it(`should ${utilityWins ? '' : 'not '}let outline-none remove the outline`, () => {
          cy.realPress('Tab');
          button('Quiet')
            .should('have.focus')
            .and('have.css', 'outline-style', utilityWins ? 'none' : ringStyle);
        });
      });
    });
  });

  context('given forced colors are active', () => {
    beforeEach(() => {
      emulateForcedColors('active');
      mountWithStyles([ringCss]);
      cy.window().should(win => {
        expect(win.matchMedia('(forced-colors: active)').matches).to.equal(true);
      });
    });

    afterEach(() => {
      emulateForcedColors('none');
    });

    // Forced colors drops box-shadow and replaces the outline color with a system color.
    const shouldKeepOutline = (subject: Cypress.Chainable<JQuery<HTMLElement>>) =>
      subject
        .should('have.css', 'outline-style', 'solid')
        .and('have.css', 'outline-width', '2px')
        .and('have.css', 'box-shadow', 'none')
        .and('not.have.css', 'outline-color', outerColor);

    it('should keep an outline on a button', () => {
      tabFromStart(tabTo.save);
      shouldKeepOutline(button('Save'));
    });

    it('should keep an outline on a checkbox indicator', () => {
      tabFromStart(tabTo.checkbox);
      shouldKeepOutline(indicator('checkbox'));
    });

    it('should keep an outline on a menu item', () => {
      tabFromStart(tabTo.menuItem);
      shouldKeepOutline(cy.findByRole('menuitem'));
    });

    it('should keep an outline on a virtual focus option', () => {
      ringedOption();
      shouldKeepOutline(cy.findByRole('option', {name: 'Apple'}));
    });

    // Tabs from a button to the checkbox and then the radio, comparing each indicator's ring
    const shouldRingIndicatorsLikeButton = () => {
      tabFromStart(tabTo.save);
      button('Save')
        .should('have.focus')
        .invoke('css', 'outline-color')
        .then(color => {
          cy.realPress('Tab');
          indicator('checkbox').should('have.css', 'outline-color', String(color));
          cy.realPress('Tab');
          indicator('radio').should('have.css', 'outline-color', String(color));
        });
    };

    it('should ring the indicators in the same color as a button', () => {
      shouldRingIndicatorsLikeButton();
    });

    context('when checked indicators are filled and set color: HighlightText', () => {
      const filledCss = '.filled { background: Highlight; color: HighlightText; }';

      beforeEach(() => {
        mountWithStyles(
          [ringCss, filledCss],
          <>
            <button>Start</button>
            <button>Save</button>
            <HiddenInput type="checkbox" indicator="after" indicatorClassName="filled" checked />
            <HiddenInput type="radio" indicator="before" indicatorClassName="filled" checked />
          </>
        );
      });

      it('should ring the indicators in the same color as a button', () => {
        shouldRingIndicatorsLikeButton();
      });
    });
  });
});
