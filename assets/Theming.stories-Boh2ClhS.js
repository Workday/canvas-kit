import a from"./Theming-CL9Un8-u.js";import{R as p}from"./RTL-DgLnJDGp.js";import{j as r}from"./jsx-runtime-Bu6AqWCO.js";import{C as n}from"./CanvasProvider-CXbU-Oqy.js";import{O as s,P as d,Q as c,R as l,m as u,S as g}from"./index-B2Oi_uCO.js";import{C as i}from"./Card-B-bV7bUc.js";import{P as F}from"./PrimaryButton-CMGMBAEo.js";import{F as t}from"./FormField-BvyhX4Qh.js";import{T as h}from"./TextInput-C9XQCdii.js";import"./index-3YbjYt95.js";import"./index-IfJi-UCQ.js";import"./index-CMuoyGq9.js";import"./iframe-Y1t9VxYV.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./union-DffSM9A8.js";import"./sparkle-CvCkjYNC.js";import"./types-wqmYQQWa.js";import"./SystemIcon-Dl_mTAYp.js";import"./Svg-DrOe_B-H.js";import"./px2rem-C0KbprIx.js";import"./components-DIgvtyMR.js";import"./cs-CmRirKzJ.js";import"./StatusIndicator-CU95iBsO.js";import"./Text-Cz_J5laP.js";import"./mergeStyles-0SjT7hXt.js";import"./Box-DMSJ-diT.js";import"./index-DZtdzgZp.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./useConstant-B_SD0x5s.js";import"./flex-DuLwfrXl.js";import"./grid-KJLeWEkX.js";import"./cornerShape-Cuh2_HcD.js";import"./index-C_4iH04t.js";import"./document-Bmp3YBI-.js";import"./ExternalHyperlink--UXbZUil.js";import"./Hyperlink-Bj-zNQJ3.js";import"./external-link-ChL2h1Cn.js";import"./SecondaryButton-r16lfEt_.js";import"./BaseButton-Da6TzR_m.js";import"./Button-rLIJVNKb.js";import"./lerna-C2DEn6QN.js";import"./Tooltip-K-uUtsz6.js";import"./useTooltip-BviDcogB.js";import"./getTransformFromPlacement-UeLUIZiF.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-DLjPFsqd.js";import"./Popper-CyHVpzZm.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-dhcgU0bi.js";import"./TypeLevelComponents-D3rfrHVf.js";import"./ColorPicker-CHvbQDQS.js";import"./ColorInput-CIDnQCc7.js";import"./check-small-BqSDQIle.js";import"./check-Ds6vsrAM.js";import"./Expandable-CdGeuBL8.js";import"./Avatar-UG3BdGKW.js";import"./chevron-up-CAo1sqci.js";import"./Dialog-a91YRbhz.js";import"./Popup-BUuvRkmj.js";import"./x-B1faap_l.js";import"./usePopupTarget-BsR9B4tc.js";import"./useInitialFocus-DQQ4UKsI.js";import"./useReturnFocus-CJMh6mou.js";import"./useFocusRedirect-D-QTa1Dd.js";import"./Breadcrumbs-BF-wffJd.js";import"./useOverflowListItemMeasure-iqUllEtZ.js";import"./useListItemRegister-Crnat_ok.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-j1s_kpl0.js";import"./OverflowTooltip-BYaTzcr0.js";import"./useListItemRovingFocus-C1QXgztz.js";import"./useListItemSelect-CkM4QXw0.js";import"./chevron-right-small-Ng-H0z5q.js";import"./related-actions-BBat1SFr.js";import"./useOverflowListTarget-3PzYmb5Z.js";import"./Flex-DvXpvgti.js";import"./Table-54ndeAsZ.js";import"./sanaTheme-BK2zkS7f.js";import"./arrow-right-small-BM2P7hno.js";import"./types-DXdjelYI.js";const x=()=>r.jsx(n,{theme:{canvas:{palette:{primary:{main:g},alert:{main:u},common:{focusOutline:l,alertInner:c,alertOuter:d,errorInner:s}}}},children:r.jsxs(i,{children:[r.jsx(i.Heading,{children:"Theming"}),r.jsxs(i.Body,{children:[r.jsx(F,{children:"Theming"}),r.jsxs(t,{error:"caution",children:[r.jsx(t.Label,{children:"Email"}),r.jsx(t.Field,{children:r.jsx(t.Input,{as:h})})]})]})]})}),e=()=>r.jsx("div",{children:r.jsx(x,{})});e.__RAW__=`import {PrimaryButton} from '@workday/canvas-kit-react/button';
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
