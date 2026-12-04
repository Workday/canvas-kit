import a from"./Theming-CqRiANou.js";import{R as p}from"./RTL-BH3sjKiv.js";import{j as r}from"./jsx-runtime-Bu6AqWCO.js";import{C as n}from"./CanvasProvider-BYAVFFqJ.js";import{O as s,P as d,Q as c,R as l,m as u,S as g}from"./index-B2Oi_uCO.js";import{C as i}from"./Card-C5Y9YZTq.js";import{P as F}from"./PrimaryButton-3IPzw8fN.js";import{F as t}from"./FormField-BIB98coW.js";import{T as h}from"./TextInput-BMtSOC5i.js";import"./index-3YbjYt95.js";import"./index-IfJi-UCQ.js";import"./index-BZW2x2nu.js";import"./iframe-DqipU3-l.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./union-BrQdlM7B.js";import"./sparkle-CvCkjYNC.js";import"./types-wqmYQQWa.js";import"./SystemIcon-DSQH0ej_.js";import"./Svg-alHQz3EP.js";import"./px2rem-C0KbprIx.js";import"./components-xzW66ayu.js";import"./cs-CmRirKzJ.js";import"./StatusIndicator-DpN5IGel.js";import"./Text-D0aCAsQx.js";import"./mergeStyles-Cx3GsdRm.js";import"./Box-DIjdHiZ7.js";import"./index-BV8liZ9O.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./useConstant-B_SD0x5s.js";import"./flex-DFCJmqOu.js";import"./grid-CEwMFgSt.js";import"./cornerShape-oSy4zcxv.js";import"./index-C_4iH04t.js";import"./document-Bmp3YBI-.js";import"./ExternalHyperlink-SPxKZ4Mg.js";import"./Hyperlink-CQuUHtIb.js";import"./external-link-ChL2h1Cn.js";import"./SecondaryButton-BpZ6Z6lm.js";import"./BaseButton-BVJWY10M.js";import"./Button-DpLefMLE.js";import"./lerna-DMScME8T.js";import"./Tooltip-BMZ8dBJR.js";import"./useTooltip-BkHbufH-.js";import"./getTransformFromPlacement-BNc5nbu5.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-CF0jk98I.js";import"./Popper-B38gGUr_.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-CHVQ3tZe.js";import"./TypeLevelComponents-DCHlA7l0.js";import"./ColorPicker-Bt9RiV__.js";import"./ColorInput-DtFQ9eVq.js";import"./check-small-BqSDQIle.js";import"./check-Ds6vsrAM.js";import"./Expandable-C4w82CAG.js";import"./Avatar-rveUL5cc.js";import"./chevron-up-CAo1sqci.js";import"./Dialog-CMzDxTHc.js";import"./Popup-CCmC_E1_.js";import"./x-B1faap_l.js";import"./usePopupTarget-Df760Mz4.js";import"./useInitialFocus-BfjnMvsR.js";import"./useReturnFocus-BRCKvNS-.js";import"./useFocusRedirect-Dv3fF0Hx.js";import"./Breadcrumbs-C4gWBIb9.js";import"./useOverflowListItemMeasure-CNrmIZVJ.js";import"./useListItemRegister-LXTztxlG.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-DdEJ_lmw.js";import"./OverflowTooltip-BoHWBmm1.js";import"./useListItemRovingFocus-DGNmDVe-.js";import"./useListItemSelect-DaDBSERL.js";import"./chevron-right-small-Ng-H0z5q.js";import"./related-actions-BBat1SFr.js";import"./useOverflowListTarget-BN82N6S2.js";import"./Flex-CTHLfZcZ.js";import"./Table-ieuW7-xL.js";import"./sanaTheme-D-cLKP6Y.js";import"./arrow-right-small-BM2P7hno.js";import"./types-DXdjelYI.js";const x=()=>r.jsx(n,{theme:{canvas:{palette:{primary:{main:g},alert:{main:u},common:{focusOutline:l,alertInner:c,alertOuter:d,errorInner:s}}}},children:r.jsxs(i,{children:[r.jsx(i.Heading,{children:"Theming"}),r.jsxs(i.Body,{children:[r.jsx(F,{children:"Theming"}),r.jsxs(t,{error:"caution",children:[r.jsx(t.Label,{children:"Email"}),r.jsx(t.Field,{children:r.jsx(t.Input,{as:h})})]})]})]})}),e=()=>r.jsx("div",{children:r.jsx(x,{})});e.__RAW__=`import {PrimaryButton} from '@workday/canvas-kit-react/button';
import {Card} from '@workday/canvas-kit-react/card';
import {CanvasProvider} from '@workday/canvas-kit-react/common';
import {FormField} from '@workday/canvas-kit-react/form-field';
import {TextInput} from '@workday/canvas-kit-react/text-input';
import {base} from '@workday/canvas-tokens-web';

const App = () => {
  return (
    <CanvasProvider
      theme={{
        canvas: {
          palette: {
            primary: {
              main: base.green600,
            },
            alert: {
              main: base.magenta600,
            },
            common: {
              focusOutline: base.purple500,
              alertInner: base.magenta400,
              alertOuter: base.magenta500,
              errorInner: base.red500,
            },
          },
        },
      }}
    >
      <Card>
        <Card.Heading>Theming</Card.Heading>
        <Card.Body>
          <PrimaryButton>Theming</PrimaryButton>
          <FormField error="caution">
            <FormField.Label>Email</FormField.Label>
            <FormField.Field>
              <FormField.Input as={TextInput} />
            </FormField.Field>
          </FormField>
        </Card.Body>
      </Card>
    </CanvasProvider>
  );
};

export const Theming = () => {
  return (
    <div>
      <App />
    </div>
  );
};
`;const Vr={title:"Features/Theming",parameters:{docs:{page:a}}},o={render:e},m={render:p};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: ThemingExample
}`,...o.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: RTLExample
}`,...m.parameters?.docs?.source}}};const Yr=["Theming","RTL"];export{m as RTL,o as Theming,Yr as __namedExportsOrder,Vr as default};
