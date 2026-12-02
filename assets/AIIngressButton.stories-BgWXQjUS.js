import{j as r}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as p}from"./index-3YbjYt95.js";import{ae as l}from"./index-CMuoyGq9.js";import{E as a,c as g}from"./union-DffSM9A8.js";import{r as c}from"./index-IfJi-UCQ.js";import{A as d}from"./AIIngressButton-CaSs-L68.js";import{c as u}from"./cs-CmRirKzJ.js";import{p as I,c as x}from"./index-C_4iH04t.js";import"./iframe-Y1t9VxYV.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./sparkle-CvCkjYNC.js";import"./types-wqmYQQWa.js";import"./SystemIcon-Dl_mTAYp.js";import"./Svg-DrOe_B-H.js";import"./px2rem-C0KbprIx.js";import"./components-DIgvtyMR.js";import"./StatusIndicator-CU95iBsO.js";import"./Text-Cz_J5laP.js";import"./mergeStyles-0SjT7hXt.js";import"./Box-DMSJ-diT.js";import"./index-DZtdzgZp.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./useConstant-B_SD0x5s.js";import"./flex-DuLwfrXl.js";import"./grid-KJLeWEkX.js";import"./cornerShape-Cuh2_HcD.js";import"./Card-B-bV7bUc.js";import"./document-Bmp3YBI-.js";import"./ExternalHyperlink--UXbZUil.js";import"./Hyperlink-Bj-zNQJ3.js";import"./external-link-ChL2h1Cn.js";import"./SecondaryButton-r16lfEt_.js";import"./BaseButton-Da6TzR_m.js";import"./Button-rLIJVNKb.js";import"./lerna-C2DEn6QN.js";import"./CanvasProvider-CXbU-Oqy.js";import"./index-B2Oi_uCO.js";import"./Tooltip-K-uUtsz6.js";import"./useTooltip-BviDcogB.js";import"./getTransformFromPlacement-UeLUIZiF.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-DLjPFsqd.js";import"./Popper-CyHVpzZm.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-dhcgU0bi.js";import"./TypeLevelComponents-D3rfrHVf.js";import"./ColorPicker-CHvbQDQS.js";import"./ColorInput-CIDnQCc7.js";import"./check-small-BqSDQIle.js";import"./TextInput-C9XQCdii.js";import"./types-DXdjelYI.js";import"./FormField-BvyhX4Qh.js";import"./check-Ds6vsrAM.js";import"./Expandable-CdGeuBL8.js";import"./Avatar-UG3BdGKW.js";import"./chevron-up-CAo1sqci.js";import"./Dialog-a91YRbhz.js";import"./Popup-BUuvRkmj.js";import"./x-B1faap_l.js";import"./usePopupTarget-BsR9B4tc.js";import"./useInitialFocus-DQQ4UKsI.js";import"./useReturnFocus-CJMh6mou.js";import"./useFocusRedirect-D-QTa1Dd.js";import"./Breadcrumbs-BF-wffJd.js";import"./useOverflowListItemMeasure-iqUllEtZ.js";import"./useListItemRegister-Crnat_ok.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-j1s_kpl0.js";import"./OverflowTooltip-BYaTzcr0.js";import"./useListItemRovingFocus-C1QXgztz.js";import"./useListItemSelect-CkM4QXw0.js";import"./chevron-right-small-Ng-H0z5q.js";import"./related-actions-BBat1SFr.js";import"./useOverflowListTarget-3PzYmb5Z.js";import"./Flex-DvXpvgti.js";import"./Table-54ndeAsZ.js";import"./index-DQ1Wqo_y.js";const n=()=>{const[o,t]=c.useState(!1);return r.jsx("div",{children:r.jsx(d,{"aria-label":o?"Hide AI Ingress":"Show AI Ingress",onClick:()=>t(!o),toggled:o})})};n.__RAW__=`import {useState} from 'react';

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
