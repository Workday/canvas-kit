import a from"./Theming-DGL8Y0a0.js";import{R as p}from"./RTL-tb6DRlX5.js";import{j as r}from"./jsx-runtime-Bu6AqWCO.js";import{C as n}from"./CanvasProvider-Da3zV_Yr.js";import{O as s,P as d,Q as c,R as l,m as u,S as g}from"./index-B2Oi_uCO.js";import{C as i}from"./Card-D4xcEvdm.js";import{P as F}from"./PrimaryButton-BEoe_kVm.js";import{F as t}from"./FormField-NJ9Lhk3n.js";import{T as h}from"./TextInput-DmjIFudu.js";import"./index-3YbjYt95.js";import"./index-IfJi-UCQ.js";import"./index-D-Dz2y38.js";import"./iframe-Brz4ca_a.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./union-EDjUDVQH.js";import"./sparkle-CvCkjYNC.js";import"./types-wqmYQQWa.js";import"./SystemIcon-Dl9bCvs0.js";import"./Svg-DTv1OR-B.js";import"./px2rem-C0KbprIx.js";import"./components-CdZDzedN.js";import"./cs-CmRirKzJ.js";import"./StatusIndicator-C4bJoL8S.js";import"./Text-BK6muVUV.js";import"./mergeStyles-BOO1P-z2.js";import"./Box-DfYtqndP.js";import"./index-DX07rvw8.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./useConstant-B_SD0x5s.js";import"./flex-D-nzZvUQ.js";import"./grid-CW5kPjf-.js";import"./cornerShape-BDBxL3ZJ.js";import"./index-C_4iH04t.js";import"./document-Bmp3YBI-.js";import"./ExternalHyperlink-DbHRQvee.js";import"./Hyperlink-CyiDykHs.js";import"./external-link-ChL2h1Cn.js";import"./SecondaryButton-DMWBoVfB.js";import"./BaseButton-u37lw8u6.js";import"./Button-BuF-IhDZ.js";import"./lerna-COb5PBNK.js";import"./Tooltip-48SC69Kq.js";import"./useTooltip-D2UUM3bu.js";import"./getTransformFromPlacement-DS0iWUBE.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-D77NoTHI.js";import"./Popper-DQd9-Nvo.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-BEutnnan.js";import"./TypeLevelComponents-D2KAkY0M.js";import"./ColorPicker-BTLst1gL.js";import"./ColorInput-CzP-UkGt.js";import"./check-small-BqSDQIle.js";import"./check-Ds6vsrAM.js";import"./Expandable-B9aewPNd.js";import"./Avatar-CjvrNlx1.js";import"./chevron-up-CAo1sqci.js";import"./Dialog-LMxskbyd.js";import"./Popup-BDgJJLNb.js";import"./x-B1faap_l.js";import"./usePopupTarget-BwGcdyBd.js";import"./useInitialFocus-J3bFkwiA.js";import"./useReturnFocus-Boexljni.js";import"./useFocusRedirect-Dn5ZMZrl.js";import"./Breadcrumbs-i1ohxzbe.js";import"./useOverflowListItemMeasure-D_252mGw.js";import"./useListItemRegister-mlMFkOvO.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-C5E9QUcd.js";import"./OverflowTooltip-blwo1ZSX.js";import"./useListItemRovingFocus-DTFtZUTX.js";import"./useListItemSelect-B4o-ugz6.js";import"./chevron-right-small-Ng-H0z5q.js";import"./related-actions-BBat1SFr.js";import"./useOverflowListTarget-BmezB0SJ.js";import"./Flex-B69DVkRC.js";import"./Table-xwfxsCts.js";import"./sanaTheme-35sD6sUg.js";import"./arrow-right-small-BM2P7hno.js";import"./types-DXdjelYI.js";const x=()=>r.jsx(n,{theme:{canvas:{palette:{primary:{main:g},alert:{main:u},common:{focusOutline:l,alertInner:c,alertOuter:d,errorInner:s}}}},children:r.jsxs(i,{children:[r.jsx(i.Heading,{children:"Theming"}),r.jsxs(i.Body,{children:[r.jsx(F,{children:"Theming"}),r.jsxs(t,{error:"caution",children:[r.jsx(t.Label,{children:"Email"}),r.jsx(t.Field,{children:r.jsx(t.Input,{as:h})})]})]})]})}),e=()=>r.jsx("div",{children:r.jsx(x,{})});e.__RAW__=`import {PrimaryButton} from '@workday/canvas-kit-react/button';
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
