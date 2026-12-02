import a from"./Theming-8gvs79Zh.js";import{R as p}from"./RTL-sVXU1v-r.js";import{j as r}from"./jsx-runtime-Bu6AqWCO.js";import{C as n}from"./CanvasProvider-rvn7p9-w.js";import{O as s,P as d,Q as c,R as l,m as u,S as g}from"./index-B2Oi_uCO.js";import{C as i}from"./Card-BcwFssRU.js";import{P as F}from"./PrimaryButton-DjAhfezq.js";import{F as t}from"./FormField-hcLqlCU4.js";import{T as h}from"./TextInput-0ceX9Ao9.js";import"./index-3YbjYt95.js";import"./index-IfJi-UCQ.js";import"./index-BvR8p7e5.js";import"./iframe-yXqDIQF6.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./union-DcjjJesQ.js";import"./sparkle-CvCkjYNC.js";import"./types-wqmYQQWa.js";import"./SystemIcon-D5paUfBV.js";import"./Svg-C4Tbw49B.js";import"./px2rem-C0KbprIx.js";import"./components-C61UMEH2.js";import"./cs-CmRirKzJ.js";import"./StatusIndicator-O-Or9nYs.js";import"./Text-Cv5zJ1ug.js";import"./mergeStyles-BoaqIGkq.js";import"./Box-H8y6Vrzr.js";import"./index-DWHOiqdi.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./useConstant-B_SD0x5s.js";import"./flex-nruk9l1k.js";import"./grid-B6Ftsb3o.js";import"./cornerShape-Bp4NXfBJ.js";import"./index-C_4iH04t.js";import"./document-Bmp3YBI-.js";import"./ExternalHyperlink-CD4JAlWp.js";import"./Hyperlink-9DkiHbqe.js";import"./external-link-ChL2h1Cn.js";import"./SecondaryButton-DvqBAk9x.js";import"./BaseButton-Dxckvkqk.js";import"./Button-W3LMhfPs.js";import"./lerna-DMOw4vEa.js";import"./Tooltip-CDqYj61D.js";import"./useTooltip-By63rvbU.js";import"./getTransformFromPlacement-uREiad8W.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-9MRTTz9r.js";import"./Popper-BnETyjR6.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-C_zxXzEV.js";import"./TypeLevelComponents-BxfF_LRj.js";import"./ColorPicker-BJ397PHI.js";import"./ColorInput-BptCPrZ1.js";import"./check-small-BqSDQIle.js";import"./check-Ds6vsrAM.js";import"./Expandable-DoRJZZa1.js";import"./Avatar-rdpg96AS.js";import"./chevron-up-CAo1sqci.js";import"./Dialog-BM_vUPqV.js";import"./Popup--00Gpf0p.js";import"./x-B1faap_l.js";import"./usePopupTarget-BNgHQXkm.js";import"./useInitialFocus-BrQCNi_v.js";import"./useReturnFocus-CPsM2j8o.js";import"./useFocusRedirect-D6cyWn4O.js";import"./Breadcrumbs-BEMZfwRX.js";import"./useOverflowListItemMeasure-C-QLFIWX.js";import"./useListItemRegister-DcM9Uxhw.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-CKqd6-X6.js";import"./OverflowTooltip-CPw9JTbh.js";import"./useListItemRovingFocus-ByEYNtn_.js";import"./useListItemSelect-Dt0P-7Oo.js";import"./chevron-right-small-Ng-H0z5q.js";import"./related-actions-BBat1SFr.js";import"./useOverflowListTarget-B7iEkSEH.js";import"./Flex-aUTGJfW-.js";import"./Table-D9NZ7qKW.js";import"./sanaTheme-DMpI54i7.js";import"./arrow-right-small-BM2P7hno.js";import"./types-DXdjelYI.js";const x=()=>r.jsx(n,{theme:{canvas:{palette:{primary:{main:g},alert:{main:u},common:{focusOutline:l,alertInner:c,alertOuter:d,errorInner:s}}}},children:r.jsxs(i,{children:[r.jsx(i.Heading,{children:"Theming"}),r.jsxs(i.Body,{children:[r.jsx(F,{children:"Theming"}),r.jsxs(t,{error:"caution",children:[r.jsx(t.Label,{children:"Email"}),r.jsx(t.Field,{children:r.jsx(t.Input,{as:h})})]})]})]})}),e=()=>r.jsx("div",{children:r.jsx(x,{})});e.__RAW__=`import {PrimaryButton} from '@workday/canvas-kit-react/button';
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
