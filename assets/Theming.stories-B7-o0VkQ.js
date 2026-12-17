import a from"./Theming-bZeAzV4o.js";import{R as p}from"./RTL-DuDOiLu4.js";import{j as r}from"./jsx-runtime-Bu6AqWCO.js";import{C as n}from"./CanvasProvider-TwvCjglQ.js";import{O as s,P as d,Q as c,R as l,m as u,S as g}from"./index-B2Oi_uCO.js";import{C as i}from"./Card-BfjYbsz0.js";import{P as F}from"./PrimaryButton-Ds0wvIn-.js";import{F as t}from"./FormField-BmvpglBj.js";import{T as h}from"./TextInput-DDDP8Oy3.js";import"./index-3YbjYt95.js";import"./index-IfJi-UCQ.js";import"./index-CUanhyiI.js";import"./iframe-B0y3KafS.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./union-D1x8b8GJ.js";import"./sparkle-CvCkjYNC.js";import"./types-wqmYQQWa.js";import"./SystemIcon-CYWB0zk7.js";import"./Svg-DJ6Aq7Tu.js";import"./px2rem-C0KbprIx.js";import"./components-DZ5B-RQM.js";import"./cs-CmRirKzJ.js";import"./StatusIndicator-CeJOD9vp.js";import"./Text-Dyyps-HV.js";import"./mergeStyles-BKOxgil4.js";import"./Box-Bt8t08J_.js";import"./index-DsKuT9Xg.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./useConstant-B_SD0x5s.js";import"./flex-CcVZByyv.js";import"./grid-QP9yYnOO.js";import"./cornerShape-DWl11nV-.js";import"./index-C_4iH04t.js";import"./document-Bmp3YBI-.js";import"./ExternalHyperlink-Bb0hakbO.js";import"./Hyperlink-BmsVlHpC.js";import"./external-link-ChL2h1Cn.js";import"./SecondaryButton-CdGwHISd.js";import"./BaseButton--aHSbqy5.js";import"./Button-CimekPqh.js";import"./lerna-Dt3JotQz.js";import"./Tooltip-WTV6ZX5r.js";import"./useTooltip-Bq1azJJs.js";import"./getTransformFromPlacement-r4A8IfJU.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-C2Ov-7F6.js";import"./Popper-cqVSPq-E.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-CJsMBou5.js";import"./TypeLevelComponents-DvgYpzie.js";import"./ColorPicker-BqnF13iQ.js";import"./ColorInput-CM9tTSDz.js";import"./check-small-BqSDQIle.js";import"./check-Ds6vsrAM.js";import"./Expandable-p-12RKyp.js";import"./Avatar-Bt6mTxSJ.js";import"./chevron-up-CAo1sqci.js";import"./Dialog-BuFaBB-5.js";import"./Popup-BswC8Krq.js";import"./x-B1faap_l.js";import"./usePopupTarget-BKBEt-IJ.js";import"./useInitialFocus-C4xD0U7i.js";import"./useReturnFocus-taKoHiOj.js";import"./useFocusRedirect-DV_65gtZ.js";import"./Breadcrumbs-DS3lDajt.js";import"./useOverflowListItemMeasure-DzbsMBp3.js";import"./useListItemRegister-wgIUEvL3.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-DJ43H-yV.js";import"./OverflowTooltip-DsXzmYfH.js";import"./useListItemRovingFocus-qc_7XBNm.js";import"./useListItemSelect-Ca8_oWE0.js";import"./chevron-right-small-Ng-H0z5q.js";import"./related-actions-BBat1SFr.js";import"./useOverflowListTarget-CiRWweII.js";import"./Flex-DokmSZrG.js";import"./Table-HoT_wcL0.js";import"./sanaTheme-CC6huqJI.js";import"./arrow-right-small-BM2P7hno.js";import"./types-DXdjelYI.js";const x=()=>r.jsx(n,{theme:{canvas:{palette:{primary:{main:g},alert:{main:u},common:{focusOutline:l,alertInner:c,alertOuter:d,errorInner:s}}}},children:r.jsxs(i,{children:[r.jsx(i.Heading,{children:"Theming"}),r.jsxs(i.Body,{children:[r.jsx(F,{children:"Theming"}),r.jsxs(t,{error:"caution",children:[r.jsx(t.Label,{children:"Email"}),r.jsx(t.Field,{children:r.jsx(t.Input,{as:h})})]})]})]})}),e=()=>r.jsx("div",{children:r.jsx(x,{})});e.__RAW__=`import {PrimaryButton} from '@workday/canvas-kit-react/button';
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
