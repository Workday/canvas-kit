import a from"./Theming-BCt8uXAp.js";import{R as p}from"./RTL-Dr6Iv3v6.js";import{j as r}from"./jsx-runtime-Bu6AqWCO.js";import{C as n}from"./CanvasProvider-Co91CLf8.js";import{O as s,P as d,Q as c,R as l,m as u,S as g}from"./index-B2Oi_uCO.js";import{C as i}from"./Card-L_cHaqpD.js";import{P as F}from"./PrimaryButton-CTJhBxa6.js";import{F as t}from"./FormField-D2pec6j-.js";import{T as h}from"./TextInput-I92n0shy.js";import"./index-3YbjYt95.js";import"./index-IfJi-UCQ.js";import"./index-ZN5ZXhN4.js";import"./iframe-CBKxuRF6.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./union-Bua_Xulw.js";import"./sparkle-CvCkjYNC.js";import"./types-wqmYQQWa.js";import"./SystemIcon-DQ7Xa4GH.js";import"./Svg-BQvwG8v0.js";import"./px2rem-C0KbprIx.js";import"./components-CwyINMEP.js";import"./cs-CmRirKzJ.js";import"./StatusIndicator-DZhvn-R_.js";import"./Text-BzuFhB2k.js";import"./mergeStyles-BWaZJGGr.js";import"./Box-BhlE3vqR.js";import"./index-DWHOiqdi.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./useConstant-B_SD0x5s.js";import"./flex-DqUulE2S.js";import"./grid-Dx0yIQLt.js";import"./cornerShape-_riHsJCy.js";import"./index-C_4iH04t.js";import"./document-Bmp3YBI-.js";import"./ExternalHyperlink-BpsrsDZb.js";import"./Hyperlink-CQJV6X3K.js";import"./external-link-ChL2h1Cn.js";import"./SecondaryButton-kAdHYKxu.js";import"./BaseButton-RuYUJNBx.js";import"./Button-DSEzIhkQ.js";import"./lerna-B_rvd-HG.js";import"./Tooltip-ADQF8gVd.js";import"./useTooltip-XSZgkdWw.js";import"./getTransformFromPlacement-DubsjXWs.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-B0fQWQwR.js";import"./Popper-gAZrwB4b.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-DwijCNyJ.js";import"./TypeLevelComponents-D94fc-91.js";import"./ColorPicker-Bfy5X5-M.js";import"./ColorInput-BJ-oKCFK.js";import"./check-small-BqSDQIle.js";import"./check-Ds6vsrAM.js";import"./Expandable-D4B-Ru4w.js";import"./Avatar-DwiOwIRt.js";import"./chevron-up-CAo1sqci.js";import"./Dialog-DWV5r7aj.js";import"./Popup-BlAR47r6.js";import"./x-B1faap_l.js";import"./usePopupTarget-BVExnTOy.js";import"./useInitialFocus-690LP_Qh.js";import"./useReturnFocus-D0dLvevN.js";import"./useFocusRedirect-CH0H2QHN.js";import"./Breadcrumbs-dmviSOy2.js";import"./useOverflowListItemMeasure-mv7YSl01.js";import"./useListItemRegister-BGbyU1tp.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-DPRBVEIe.js";import"./OverflowTooltip-mduYYo1x.js";import"./useListItemRovingFocus-fl6HtLny.js";import"./useListItemSelect-DQGtE6Qe.js";import"./chevron-right-small-Ng-H0z5q.js";import"./related-actions-BBat1SFr.js";import"./useOverflowListTarget-B2rvx5pW.js";import"./Flex-a-khT2wO.js";import"./Table-DIJ7mWWY.js";import"./sanaTheme-BO2g7SQD.js";import"./arrow-right-small-BM2P7hno.js";import"./types-DXdjelYI.js";const x=()=>r.jsx(n,{theme:{canvas:{palette:{primary:{main:g},alert:{main:u},common:{focusOutline:l,alertInner:c,alertOuter:d,errorInner:s}}}},children:r.jsxs(i,{children:[r.jsx(i.Heading,{children:"Theming"}),r.jsxs(i.Body,{children:[r.jsx(F,{children:"Theming"}),r.jsxs(t,{error:"caution",children:[r.jsx(t.Label,{children:"Email"}),r.jsx(t.Field,{children:r.jsx(t.Input,{as:h})})]})]})]})}),e=()=>r.jsx("div",{children:r.jsx(x,{})});e.__RAW__=`import {PrimaryButton} from '@workday/canvas-kit-react/button';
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
