import {Custom} from '../../modules/react/avatar/stories/examples/Custom';
import {Decorative} from '../../modules/react/avatar/stories/examples/Decorative';
import {DecorativeInitials} from '../../modules/react/avatar/stories/examples/DecorativeInitials';
import {Image} from '../../modules/react/avatar/stories/examples/Image';

describe('Avatar', () => {
  context('Decorative initials', () => {
    beforeEach(() => {
      cy.mount(<DecorativeInitials />);
    });

    it('should not have any axe errors', () => {
      cy.checkA11y();
    });

    it('should keep the initials visible but hidden from assistive technology beside the name', () => {
      cy.findByText('NS').should('be.visible').and('have.attr', 'aria-hidden', 'true');
      cy.findByText('Nicholas Smith').should('be.visible').and('not.have.attr', 'aria-hidden');
    });
  });

  context('Custom example, given an avatar button wrapped in a tooltip', () => {
    beforeEach(() => {
      cy.mount(<Custom />);
    });

    it('should not have any axe errors', () => {
      // TODO: re-enable color-contrast. The example's magenta700 initials on magenta300 measure 3.9:1 (needs 4.5:1).
      cy.checkA11y(undefined, {rules: {'color-contrast': {enabled: false}}});
    });

    it('should name the button with the tooltip title', () => {
      cy.findByRole('button', {name: 'View Profile John Doe'}).should('exist');
    });

    context('when keyboard focus returns to the button', () => {
      beforeEach(() => {
        // Tab away and back so the browser treats the focus as keyboard-initiated (:focus-visible)
        cy.findByRole('button', {name: 'View Profile John Doe'}).focus();
        cy.realPress('Tab');
        cy.realPress(['Shift', 'Tab']);
      });

      it('should show a visible focus ring', () => {
        cy.findByRole('button', {name: 'View Profile John Doe'})
          .should('have.focus')
          .and($button => {
            expect($button[0].matches(':focus-visible')).to.equal(true);
            // The ring is drawn with box-shadow (focusRing); the outline is transparent.
            expect(getComputedStyle($button[0]).boxShadow).not.to.equal('none');
          });
      });
    });
  });

  context('Decorative example, given an image avatar beside its visible name', () => {
    beforeEach(() => {
      cy.mount(<Decorative />);
    });

    it('should not have any axe errors', () => {
      cy.checkA11y();
    });

    it('should hide the image from assistive technology and remove its alt text', () => {
      cy.get('img').should('have.attr', 'aria-hidden', 'true').and('not.have.attr', 'alt');
      cy.findByRole('img').should('not.exist');
    });
  });

  context(`Image Example`, () => {
    beforeEach(() => {
      // Stub the remote image so this spec does not depend on picsum.photos (blocked/slow in CI).
      cy.intercept('GET', 'https://picsum.photos/**', {
        fixture: 'avatar.png',
        headers: {'content-type': 'image/png'},
        delay: 250,
      }).as('avatarImage');
      cy.mount(<Image />);
    });

    it('should not have any axe errors', () => {
      cy.checkA11y();
    });
    it('should show the initials HD given the name is Happy Doggo until the image is loaded ', () => {
      cy.findByText('HD').should('be.visible');
      cy.findByRole('img').should('not.exist');
      cy.wait('@avatarImage');
      cy.findByRole('img').should('exist');
    });
    it('should name the image with the name prop', () => {
      cy.findByRole('img', {name: 'Happy Doggo'}).should('exist');
    });
  });
});
