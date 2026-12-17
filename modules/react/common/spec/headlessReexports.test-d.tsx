import {expectTypeOf} from 'expect-type';

import * as collection from '@workday/canvas-kit-headless-react/collection';
import * as headless from '@workday/canvas-kit-headless-react/common';
import * as disclosure from '@workday/canvas-kit-headless-react/disclosure';
import * as popup from '@workday/canvas-kit-headless-react/popup';
import * as reactCollection from '@workday/canvas-kit-react/collection';
import * as react from '@workday/canvas-kit-react/common';
import * as reactDisclosure from '@workday/canvas-kit-react/disclosure';
import * as reactPopup from '@workday/canvas-kit-react/popup';

describe('canvas-kit-react re-exports of canvas-kit-headless-react', () => {
  describe('common', () => {
    it('should export the component and model factories with the same types', () => {
      expectTypeOf(react.createComponent).toEqualTypeOf<typeof headless.createComponent>();
      expectTypeOf(react.createContainer).toEqualTypeOf<typeof headless.createContainer>();
      expectTypeOf(react.createSubcomponent).toEqualTypeOf<typeof headless.createSubcomponent>();
      expectTypeOf(react.createModelHook).toEqualTypeOf<typeof headless.createModelHook>();
      expectTypeOf(react.createElemPropsHook).toEqualTypeOf<typeof headless.createElemPropsHook>();
      expectTypeOf(react.composeHooks).toEqualTypeOf<typeof headless.composeHooks>();
      expectTypeOf(react.mergeProps).toEqualTypeOf<typeof headless.mergeProps>();
    });

    it('should export the component and model types', () => {
      expectTypeOf<react.ElementComponent<'div', {}>>().toEqualTypeOf<
        headless.ElementComponent<'div', {}>
      >();
      expectTypeOf<
        react.ExtractProps<react.ElementComponent<'div', {foo: string}>>
      >().toEqualTypeOf<headless.ExtractProps<headless.ElementComponent<'div', {foo: string}>>>();
      expectTypeOf<react.Model<{foo: string}, {}>>().toEqualTypeOf<
        headless.Model<{foo: string}, {}>
      >();
    });

    it('should export the same utilities', () => {
      expectTypeOf(react.useUniqueId).toEqualTypeOf<typeof headless.useUniqueId>();
      expectTypeOf(react.resetUniqueIdCount).toEqualTypeOf<typeof headless.resetUniqueIdCount>();
      expectTypeOf(react.CanvasBrandStyleContext).toEqualTypeOf<
        typeof headless.CanvasBrandStyleContext
      >();
    });

    it('should keep the styled AccessibleHide, which supports `cs`', () => {
      expectTypeOf<react.ExtractProps<typeof react.AccessibleHide>>().toHaveProperty('cs');
      expectTypeOf<react.ExtractProps<typeof headless.AccessibleHide>>().not.toHaveProperty('cs');
      expectTypeOf(react.accessibleHideStyles).not.toBeAny();
    });
  });

  describe('collection', () => {
    it('should export the list models with the same types', () => {
      expectTypeOf(reactCollection.useListModel).toEqualTypeOf<typeof collection.useListModel>();
      expectTypeOf(reactCollection.useOverflowListModel).toEqualTypeOf<
        typeof collection.useOverflowListModel
      >();
      expectTypeOf(reactCollection.navigationManager).toEqualTypeOf<
        typeof collection.navigationManager
      >();
    });
  });

  describe('disclosure', () => {
    it('should export the disclosure model with the same type', () => {
      expectTypeOf(reactDisclosure.useDisclosureModel).toEqualTypeOf<
        typeof disclosure.useDisclosureModel
      >();
    });
  });

  describe('popup', () => {
    it('should export the popup model and Popper with the same types', () => {
      expectTypeOf(reactPopup.usePopupModel).toEqualTypeOf<typeof popup.usePopupModel>();
      expectTypeOf(reactPopup.Popper).toEqualTypeOf<typeof popup.Popper>();
      expectTypeOf<reactPopup.Placement>().toEqualTypeOf<popup.Placement>();
    });
  });
});
