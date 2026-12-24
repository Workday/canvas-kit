// The pattern for testing headless components: a real browser, and only a consumer's stylesheet.
// See "Headless component tests" in modules/docs/mdx/TESTING.mdx.
import * as React from 'react';

import {AccessibleHide} from '@workday/canvas-kit-headless-react/common';
import {
  Popper,
  useAlwaysCloseOnOutsideClick,
  useCloseOnEscape,
  useFocusRedirect,
  usePopupModel,
  usePopupPopper,
  usePopupTarget,
  useReturnFocus,
} from '@workday/canvas-kit-headless-react/popup';

import styles from './Popup.module.css';

const ConsumerPopup = () => {
  const model = usePopupModel();
  useCloseOnEscape(model);
  useAlwaysCloseOnOutsideClick(model);
  useReturnFocus(model);
  useFocusRedirect(model);

  const visible = model.state.visibility !== 'hidden';
  const titleId = `${model.state.id}-title`;
  const descriptionId = `${model.state.id}-description`;

  // `useInitialFocus` isn't in the headless package yet, so the application moves focus itself.
  const cancelRef = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    if (visible) {
      requestAnimationFrame(() => cancelRef.current?.focus());
    }
  }, [visible]);

  const targetProps = usePopupTarget(model, {className: styles.target});
  const popperProps = usePopupPopper(model);

  return (
    <>
      <button type="button" {...targetProps} aria-haspopup="dialog" aria-expanded={visible}>
        Delete Item
      </button>
      <Popper {...popperProps}>
        <div
          role="dialog"
          className={styles.dialog}
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
        >
          <h2 id={titleId}>Delete Item</h2>
          <AccessibleHide as="p" id={descriptionId} className={styles.description}>
            This can't be undone.
          </AccessibleHide>
          <button
            type="button"
            ref={cancelRef}
            className={styles.button}
            onClick={model.events.hide}
          >
            Cancel
          </button>
          <button type="button" className={styles.button} onClick={model.events.hide}>
            Delete
          </button>
        </div>
      </Popper>
      <button type="button" className={styles.button}>
        Next Focusable Button
      </button>
    </>
  );
};

const findTarget = () => cy.findByRole('button', {name: 'Delete Item'});
const findDialog = () => cy.findByRole('dialog', {name: 'Delete Item'});

/**
 * Every class in the document, including portalled content, must come from the consumer. That rules
 * out Emotion's `css-*` classes and Canvas class names like `cnvs-*` and `wd-*`.
 */
const shouldOnlyHaveConsumerStyling = () => {
  const consumerClassNames = Object.values(styles);

  cy.document().should(document => {
    const classNames = Array.from(document.body.querySelectorAll('[class]')).flatMap(element =>
      Array.from(element.classList)
    );

    expect(classNames).to.have.length.above(0);
    expect(classNames.filter(name => !consumerClassNames.includes(name))).to.deep.equal([]);
    expect(document.querySelectorAll('style[data-emotion]')).to.have.length(0);
  });
};

describe('Headless Popup', () => {
  context('given a popup styled only by a CSS Module', () => {
    beforeEach(() => {
      cy.mount(<ConsumerPopup />);
    });

    it('should not have any axe errors', () => {
      cy.checkA11y();
    });

    it('should only have the class names of the consumer', () => {
      shouldOnlyHaveConsumerStyling();
    });

    it('should put the consumer className on the target', () => {
      findTarget().should('have.class', styles.target);
    });

    it('should style the target with the consumer CSS', () => {
      findTarget()
        .should('have.css', 'padding', '7px 13px')
        .and('have.css', 'border-radius', '9px')
        .and('have.css', 'background-color', 'rgb(10, 20, 30)');
    });

    context('when the target is focused and Enter is pressed', () => {
      beforeEach(() => {
        findTarget().focus().realPress('Enter');
      });

      it('should not have any axe errors', () => {
        findDialog().should('be.visible');
        cy.checkA11y();
      });

      it('should only have the class names of the consumer', () => {
        findDialog().should('be.visible');
        shouldOnlyHaveConsumerStyling();
      });

      it('should put the consumer classNames on the dialog and its content', () => {
        findDialog().should('have.class', styles.dialog);
        cy.findByText("This can't be undone.").should('have.class', styles.description);
      });

      it('should style the dialog and the expanded target with the consumer CSS', () => {
        findDialog()
          .should('have.css', 'padding', '23px')
          .and('have.css', 'border-top-color', 'rgb(100, 0, 150)');
        // `AccessibleHide` hides with inline styles and still takes the consumer's CSS.
        cy.findByText("This can't be undone.")
          .should('have.css', 'width', '1px')
          .and('have.css', 'letter-spacing', '3px');
        findTarget().should('have.css', 'background-color', 'rgb(40, 50, 60)');
      });

      it('should show the consumer focus ring on the focused button', () => {
        cy.findByRole('button', {name: 'Cancel'})
          .should('have.focus')
          .and('have.css', 'outline-color', 'rgb(200, 0, 0)');
      });

      context('when Escape is pressed', () => {
        beforeEach(() => {
          cy.findByRole('button', {name: 'Cancel'}).should('have.focus').realPress('Escape');
        });

        it('should hide the popup', () => {
          cy.findByRole('dialog').should('not.exist');
        });

        it('should return focus to the target', () => {
          findTarget().should('have.focus');
        });
      });

      context('when Tab is pressed on the last button of the popup', () => {
        beforeEach(() => {
          cy.findByRole('button', {name: 'Cancel'}).should('have.focus').realPress('Tab');
          cy.findByRole('button', {name: 'Delete'}).should('have.focus').realPress('Tab');
        });

        it('should hide the popup', () => {
          cy.findByRole('dialog').should('not.exist');
        });

        it('should move focus to the element after the target', () => {
          cy.findByRole('button', {name: 'Next Focusable Button'}).should('have.focus');
        });
      });

      context('when Shift + Tab is pressed on the first button of the popup', () => {
        beforeEach(() => {
          cy.findByRole('button', {name: 'Cancel'})
            .should('have.focus')
            .realPress(['Shift', 'Tab']);
        });

        it('should hide the popup', () => {
          cy.findByRole('dialog').should('not.exist');
        });

        it('should return focus to the target', () => {
          findTarget().should('have.focus');
        });
      });
    });
  });
});
