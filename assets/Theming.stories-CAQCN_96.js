import a from"./Theming-DNACY9hN.js";import{R as p}from"./RTL-BFYG4fdB.js";import{j as r}from"./jsx-runtime-Bu6AqWCO.js";import{C as n}from"./CanvasProvider-BMIH-yTg.js";import{O as s,P as d,Q as c,R as l,m as u,S as g}from"./index-B2Oi_uCO.js";import{C as i}from"./Card-DMsEWmlu.js";import{P as F}from"./PrimaryButton-BLiZU0La.js";import{F as t}from"./FormField-CvAYUUy_.js";import{T as h}from"./TextInput-KcEoSnZb.js";import"./index-3YbjYt95.js";import"./index-IfJi-UCQ.js";import"./index-hi5PfhbK.js";import"./iframe-q55qlSVT.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./union-DrKyhalc.js";import"./sparkle-CvCkjYNC.js";import"./types-wqmYQQWa.js";import"./SystemIcon-DIgsue4L.js";import"./Svg-B2KIsxFe.js";import"./px2rem-C0KbprIx.js";import"./components-DUOzFe0v.js";import"./cs-CmRirKzJ.js";import"./StatusIndicator-BkhBAcdX.js";import"./Text-BVgtZ-1L.js";import"./mergeStyles-DxszKRfU.js";import"./Box-YlURQFCi.js";import"./index-DsKuT9Xg.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./useConstant-B_SD0x5s.js";import"./flex-CgZ4S_gB.js";import"./grid-BsKuiMAL.js";import"./cornerShape-CYZaReRQ.js";import"./index-C_4iH04t.js";import"./document-Bmp3YBI-.js";import"./ExternalHyperlink-BSzy4ZSu.js";import"./Hyperlink-D9w66ptP.js";import"./external-link-ChL2h1Cn.js";import"./SecondaryButton-Dx9NCoZP.js";import"./BaseButton-CFpvHWYD.js";import"./Button-DqD2DFrz.js";import"./lerna-B166PIaT.js";import"./Tooltip-CJ1LbrLU.js";import"./useTooltip-BihkAke5.js";import"./getTransformFromPlacement-CijIhTMM.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-DY2FVsX7.js";import"./Popper-BhyQZAOI.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-DBZPEKHW.js";import"./TypeLevelComponents-DyOJdcma.js";import"./ColorPicker-DpoWFquD.js";import"./ColorInput-OJNOpmEl.js";import"./check-small-BqSDQIle.js";import"./check-Ds6vsrAM.js";import"./Expandable-BmdNMBkn.js";import"./Avatar-DPGKLyOU.js";import"./chevron-up-CAo1sqci.js";import"./Dialog-CTA4b1ZL.js";import"./Popup-C1xc24XS.js";import"./x-B1faap_l.js";import"./usePopupTarget-DLirepRn.js";import"./useInitialFocus-l4dHLOTp.js";import"./useReturnFocus-Ce8rt86T.js";import"./useFocusRedirect-BfPvQxio.js";import"./Breadcrumbs-CV5yz05E.js";import"./useOverflowListItemMeasure-AbdZaWXR.js";import"./useListItemRegister-BNjl8V5I.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-BLWvfPH_.js";import"./OverflowTooltip-Db4lsUvA.js";import"./useListItemRovingFocus-I8uptQTG.js";import"./useListItemSelect-Ybyq-VUb.js";import"./chevron-right-small-Ng-H0z5q.js";import"./related-actions-BBat1SFr.js";import"./useOverflowListTarget-D2nj77FA.js";import"./Flex-Bn81VJu4.js";import"./Table-F09K5tzM.js";import"./sanaTheme-rZTc0TS_.js";import"./arrow-right-small-BM2P7hno.js";import"./types-DXdjelYI.js";const x=()=>r.jsx(n,{theme:{canvas:{palette:{primary:{main:g},alert:{main:u},common:{focusOutline:l,alertInner:c,alertOuter:d,errorInner:s}}}},children:r.jsxs(i,{children:[r.jsx(i.Heading,{children:"Theming"}),r.jsxs(i.Body,{children:[r.jsx(F,{children:"Theming"}),r.jsxs(t,{error:"caution",children:[r.jsx(t.Label,{children:"Email"}),r.jsx(t.Field,{children:r.jsx(t.Input,{as:h})})]})]})]})}),e=()=>r.jsx("div",{children:r.jsx(x,{})});e.__RAW__=`import {PrimaryButton} from '@workday/canvas-kit-react/button';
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
