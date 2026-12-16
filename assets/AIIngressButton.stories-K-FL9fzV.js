import{j as r}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as p}from"./index-3YbjYt95.js";import{ae as l}from"./index-hi5PfhbK.js";import{E as a,c as g}from"./union-DrKyhalc.js";import{r as c}from"./index-IfJi-UCQ.js";import{A as d}from"./AIIngressButton-FmvGkXbT.js";import{c as u}from"./cs-CmRirKzJ.js";import{p as I,c as x}from"./index-C_4iH04t.js";import"./iframe-q55qlSVT.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./sparkle-CvCkjYNC.js";import"./types-wqmYQQWa.js";import"./SystemIcon-DIgsue4L.js";import"./Svg-B2KIsxFe.js";import"./px2rem-C0KbprIx.js";import"./components-DUOzFe0v.js";import"./StatusIndicator-BkhBAcdX.js";import"./Text-BVgtZ-1L.js";import"./mergeStyles-DxszKRfU.js";import"./Box-YlURQFCi.js";import"./index-DsKuT9Xg.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./useConstant-B_SD0x5s.js";import"./flex-CgZ4S_gB.js";import"./grid-BsKuiMAL.js";import"./cornerShape-CYZaReRQ.js";import"./Card-DMsEWmlu.js";import"./document-Bmp3YBI-.js";import"./ExternalHyperlink-BSzy4ZSu.js";import"./Hyperlink-D9w66ptP.js";import"./external-link-ChL2h1Cn.js";import"./SecondaryButton-Dx9NCoZP.js";import"./BaseButton-CFpvHWYD.js";import"./Button-DqD2DFrz.js";import"./lerna-B166PIaT.js";import"./CanvasProvider-BMIH-yTg.js";import"./index-B2Oi_uCO.js";import"./Tooltip-CJ1LbrLU.js";import"./useTooltip-BihkAke5.js";import"./getTransformFromPlacement-CijIhTMM.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-DY2FVsX7.js";import"./Popper-BhyQZAOI.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-DBZPEKHW.js";import"./TypeLevelComponents-DyOJdcma.js";import"./ColorPicker-DpoWFquD.js";import"./ColorInput-OJNOpmEl.js";import"./check-small-BqSDQIle.js";import"./TextInput-KcEoSnZb.js";import"./types-DXdjelYI.js";import"./FormField-CvAYUUy_.js";import"./check-Ds6vsrAM.js";import"./Expandable-BmdNMBkn.js";import"./Avatar-DPGKLyOU.js";import"./chevron-up-CAo1sqci.js";import"./Dialog-CTA4b1ZL.js";import"./Popup-C1xc24XS.js";import"./x-B1faap_l.js";import"./usePopupTarget-DLirepRn.js";import"./useInitialFocus-l4dHLOTp.js";import"./useReturnFocus-Ce8rt86T.js";import"./useFocusRedirect-BfPvQxio.js";import"./Breadcrumbs-CV5yz05E.js";import"./useOverflowListItemMeasure-AbdZaWXR.js";import"./useListItemRegister-BNjl8V5I.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-BLWvfPH_.js";import"./OverflowTooltip-Db4lsUvA.js";import"./useListItemRovingFocus-I8uptQTG.js";import"./useListItemSelect-Ybyq-VUb.js";import"./chevron-right-small-Ng-H0z5q.js";import"./related-actions-BBat1SFr.js";import"./useOverflowListTarget-D2nj77FA.js";import"./Flex-Bn81VJu4.js";import"./Table-F09K5tzM.js";import"./index-DQ1Wqo_y.js";const n=()=>{const[o,t]=c.useState(!1);return r.jsx("div",{children:r.jsx(d,{"aria-label":o?"Hide AI Ingress":"Show AI Ingress",onClick:()=>t(!o),toggled:o})})};n.__RAW__=`import {useState} from 'react';

import {AIIngressButton} from '@workday/canvas-kit-labs-react/ai-ingress-button';

export const Basic = () => {
  const [toggled, setToggled] = useState(false);
  return (
    <div>
      <AIIngressButton
        aria-label={toggled ? 'Hide AI Ingress' : 'Show AI Ingress'}
        onClick={() => setToggled(!toggled)}
        toggled={toggled}
      />
    </div>
  );
};
`;const h=u({background:x.surface.contrast.strong,padding:I.xxl}),i=()=>{const[o,t]=c.useState(!1);return r.jsx("div",{className:h,children:r.jsx(d,{variant:"inverse",onClick:()=>t(!o),"aria-label":o?"Hide Ingress":"Show Ingress",toggled:o})})};i.__RAW__=`import {useState} from 'react';

import {AIIngressButton} from '@workday/canvas-kit-labs-react/ai-ingress-button';
import {createStyles} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

const darkBackground = createStyles({
  background: system.color.surface.contrast.strong,
  padding: system.padding.xxl,
});

export const Inverse = () => {
  const [toggled, setToggled] = useState(false);
  return (
    <div className={darkBackground}>
      <AIIngressButton
        variant="inverse"
        onClick={() => setToggled(!toggled)}
        aria-label={toggled ? 'Hide Ingress' : 'Show Ingress'}
        toggled={toggled}
      />
    </div>
  );
};
`;function m(o){const t={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...p(),...o.components};return r.jsxs(r.Fragment,{children:[r.jsx(l,{of:f}),`
`,r.jsx(t.h1,{id:"ai-ingress-button",children:"AI Ingress Button"}),`
`,r.jsx(t.p,{children:"CTA to open and close AI Ingress Button"}),`
`,r.jsx(t.h2,{id:"installation",children:"Installation"}),`
`,r.jsx(t.pre,{children:r.jsx(t.code,{className:"language-sh",children:`yarn add @workday/canvas-kit-labs-react
`})}),`
`,r.jsx(t.h2,{id:"usage",children:"Usage"}),`
`,r.jsx(t.h3,{id:"basic-example",children:"Basic Example"}),`
`,r.jsx(t.p,{children:"You can click to toggle the AI Ingress Button."}),`
`,r.jsx(a,{code:n}),`
`,r.jsx(t.h3,{id:"inverse-example",children:"Inverse Example"}),`
`,r.jsx(t.p,{children:"The Button can also be used on dark backgrounds."}),`
`,r.jsx(a,{code:i}),`
`,r.jsx(t.h2,{id:"component-api",children:"Component API"}),`
`,r.jsx(g,{name:"AIIngressButton",hideDescription:!0})]})}function k(o={}){const{wrapper:t}={...p(),...o.components};return t?r.jsx(t,{...o,children:r.jsx(m,{...o})}):m(o)}const f={title:"Labs/AI Ingress Button (AI)",tags:["autodocs"],parameters:{docs:{page:k}}},e={render:n},s={render:i};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: BasicExample
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: InverseExample
}`,...s.parameters?.docs?.source}}};const Kr=["Basic","Inverse"];export{e as Basic,s as Inverse,Kr as __namedExportsOrder,f as default};
