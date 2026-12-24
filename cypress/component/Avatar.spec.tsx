import {Avatar} from '../../modules/react/avatar';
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

  context(`Image Example`, () => {
    it('should not have any axe errors', () => {
      // Stub the remote image so this spec does not depend on picsum.photos (blocked/slow in CI).
      cy.intercept('GET', 'https://picsum.photos/**', {
        fixture: 'avatar.png',
        headers: {'content-type': 'image/png'},
      });
      cy.mount(<Image />);
      cy.findByRole('img').should('be.visible');
      cy.checkA11y();
    });

    it('should show the initials HD given the name is Happy Doggo until the image is loaded ', () => {
      // Hold the response until the initials are checked, so a slow run can't miss them. The URL is
      // unique to each attempt because the browser can reuse an image it has already loaded.
      const url = `https://picsum.photos/held-${Cypress.currentRetry}`;
      let releaseImage: () => void;
      const imageReleased = new Promise<void>(resolve => {
        releaseImage = resolve;
      });
      cy.intercept('GET', url, req =>
        imageReleased.then(() =>
          req.reply({fixture: 'avatar.png', headers: {'content-type': 'image/png'}})
        )
      );
      cy.mount(<Avatar name="Happy Doggo" url={url} />);

      cy.findByText('HD').should('be.visible');
      cy.findByRole('img').should('not.exist');
      cy.then(() => releaseImage());
      cy.findByRole('img').should('be.visible');
    });
  });
});
