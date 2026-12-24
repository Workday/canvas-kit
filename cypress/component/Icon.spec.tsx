import {accountsIcon} from '@workday/canvas-system-icons-web';

import {SystemIcon} from '../../modules/headless-react/icon';
import {ExpressiveBasic} from '../../modules/react/icon/stories/examples/ExpressiveBasic';
import {SVGBasic} from '../../modules/react/icon/stories/examples/SVGBasic';
import {SystemBasic} from '../../modules/react/icon/stories/examples/SystemBasic';
import {SystemCircleBasic} from '../../modules/react/icon/stories/examples/SystemCircleBasic';

// The SVG elements are only painted if React created them in the SVG namespace
const iconsShouldRender = () => {
  cy.get('[data-cy-root] svg').each($svg => {
    const {width, height} = ($svg[0] as unknown as SVGGraphicsElement).getBBox();

    expect($svg[0].namespaceURI).to.equal('http://www.w3.org/2000/svg');
    expect(Math.min(width, height), $svg.attr('class')).to.be.greaterThan(0);
    cy.wrap($svg).should('be.visible');
  });
};

describe('Icon', () => {
  [
    {name: 'a headless system icon', element: <SystemIcon icon={accountsIcon} />},
    {name: 'the system icon example', element: <SystemBasic />},
    {name: 'the system icon circle example', element: <SystemCircleBasic />},
    {name: 'the expressive icon example', element: <ExpressiveBasic />},
    {name: 'the Svg example', element: <SVGBasic />},
  ].forEach(({name, element}) => {
    context(name, () => {
      beforeEach(() => {
        cy.mount(element);
      });

      it('should render its icons', () => {
        iconsShouldRender();
      });

      it('should not have any axe errors', () => {
        cy.checkA11y();
      });
    });
  });
});
