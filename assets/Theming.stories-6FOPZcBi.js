import a from"./Theming-BNneVjVc.js";import{R as p}from"./RTL-D0BeyMQg.js";import{j as r}from"./jsx-runtime-Bu6AqWCO.js";import{C as n}from"./CanvasProvider-CH6XHlG3.js";import{O as s,P as d,Q as c,R as l,m as u,S as g}from"./index-B2Oi_uCO.js";import{C as i}from"./Card-ByfCQxBS.js";import{P as F}from"./PrimaryButton-DImlU11_.js";import{F as t}from"./FormField-DBzwKA43.js";import{T as h}from"./TextInput-ChynAcOi.js";import"./index-3YbjYt95.js";import"./index-IfJi-UCQ.js";import"./index-Dba0sRsx.js";import"./iframe-nZ7P_sKn.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./union-Dqraecb_.js";import"./sparkle-CvCkjYNC.js";import"./types-wqmYQQWa.js";import"./SystemIcon-B4g5hjQB.js";import"./Svg-B20tYDP9.js";import"./px2rem-C0KbprIx.js";import"./components-BR4N-qfR.js";import"./cs-CmRirKzJ.js";import"./StatusIndicator-Z1oJdK_Z.js";import"./Text-x3w3-OGa.js";import"./mergeStyles-Dh8lvIOW.js";import"./Box-Cz5ONYpM.js";import"./index-DX07rvw8.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./useConstant-B_SD0x5s.js";import"./flex-Dd8h2nKU.js";import"./grid-DW08JWZp.js";import"./cornerShape-DHNkCc8i.js";import"./index-C_4iH04t.js";import"./document-Bmp3YBI-.js";import"./ExternalHyperlink-B8VrJYex.js";import"./Hyperlink-izuAB8aB.js";import"./external-link-ChL2h1Cn.js";import"./SecondaryButton-DUk_6Ezc.js";import"./BaseButton-D8l_paKT.js";import"./Button-6lTF9p6Z.js";import"./lerna-C55pO7uj.js";import"./Tooltip-BurqZrb2.js";import"./useTooltip-BlSx-DzU.js";import"./getTransformFromPlacement-Bv7lLRof.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-DTo0wg-2.js";import"./Popper-D7LRaekc.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-Doo-NFx5.js";import"./TypeLevelComponents-BzeIF4h0.js";import"./ColorPicker-oZSATfPH.js";import"./ColorInput-BKZlo6Zf.js";import"./check-small-BqSDQIle.js";import"./check-Ds6vsrAM.js";import"./Expandable-CxYlhOhH.js";import"./Avatar-C9bV3T0Y.js";import"./chevron-up-CAo1sqci.js";import"./Dialog-WVRutgdn.js";import"./Popup-ZdEk8yzA.js";import"./x-B1faap_l.js";import"./usePopupTarget-jFe3_USZ.js";import"./useInitialFocus-Cv7MZHiJ.js";import"./useReturnFocus-CLW3QuxK.js";import"./useFocusRedirect-CAmauhXN.js";import"./Breadcrumbs-B_gz7QVe.js";import"./useOverflowListItemMeasure-C78ukYTa.js";import"./useListItemRegister-VTg2LdRi.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-BPTv59MJ.js";import"./OverflowTooltip-D5feMWoL.js";import"./useListItemRovingFocus-cymOMtWK.js";import"./useListItemSelect-B6tAUMp0.js";import"./chevron-right-small-Ng-H0z5q.js";import"./related-actions-BBat1SFr.js";import"./useOverflowListTarget-D-DL_BEh.js";import"./Flex-DshVXvJL.js";import"./Table-C3de2RVL.js";import"./sanaTheme-BjG5XIvL.js";import"./arrow-right-small-BM2P7hno.js";import"./types-DXdjelYI.js";const x=()=>r.jsx(n,{theme:{canvas:{palette:{primary:{main:g},alert:{main:u},common:{focusOutline:l,alertInner:c,alertOuter:d,errorInner:s}}}},children:r.jsxs(i,{children:[r.jsx(i.Heading,{children:"Theming"}),r.jsxs(i.Body,{children:[r.jsx(F,{children:"Theming"}),r.jsxs(t,{error:"caution",children:[r.jsx(t.Label,{children:"Email"}),r.jsx(t.Field,{children:r.jsx(t.Input,{as:h})})]})]})]})}),e=()=>r.jsx("div",{children:r.jsx(x,{})});e.__RAW__=`import {PrimaryButton} from '@workday/canvas-kit-react/button';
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
