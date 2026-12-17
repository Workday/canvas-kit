import{j as r}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as p}from"./index-3YbjYt95.js";import{ae as l}from"./index-CUanhyiI.js";import{E as a,c as g}from"./union-D1x8b8GJ.js";import{r as c}from"./index-IfJi-UCQ.js";import{A as d}from"./AIIngressButton-KMqhhJ69.js";import{c as u}from"./cs-CmRirKzJ.js";import{p as I,c as x}from"./index-C_4iH04t.js";import"./iframe-B0y3KafS.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./sparkle-CvCkjYNC.js";import"./types-wqmYQQWa.js";import"./SystemIcon-CYWB0zk7.js";import"./Svg-DJ6Aq7Tu.js";import"./px2rem-C0KbprIx.js";import"./components-DZ5B-RQM.js";import"./StatusIndicator-CeJOD9vp.js";import"./Text-Dyyps-HV.js";import"./mergeStyles-BKOxgil4.js";import"./Box-Bt8t08J_.js";import"./index-DsKuT9Xg.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./useConstant-B_SD0x5s.js";import"./flex-CcVZByyv.js";import"./grid-QP9yYnOO.js";import"./cornerShape-DWl11nV-.js";import"./Card-BfjYbsz0.js";import"./document-Bmp3YBI-.js";import"./ExternalHyperlink-Bb0hakbO.js";import"./Hyperlink-BmsVlHpC.js";import"./external-link-ChL2h1Cn.js";import"./SecondaryButton-CdGwHISd.js";import"./BaseButton--aHSbqy5.js";import"./Button-CimekPqh.js";import"./lerna-Dt3JotQz.js";import"./CanvasProvider-TwvCjglQ.js";import"./index-B2Oi_uCO.js";import"./Tooltip-WTV6ZX5r.js";import"./useTooltip-Bq1azJJs.js";import"./getTransformFromPlacement-r4A8IfJU.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-C2Ov-7F6.js";import"./Popper-cqVSPq-E.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-CJsMBou5.js";import"./TypeLevelComponents-DvgYpzie.js";import"./ColorPicker-BqnF13iQ.js";import"./ColorInput-CM9tTSDz.js";import"./check-small-BqSDQIle.js";import"./TextInput-DDDP8Oy3.js";import"./types-DXdjelYI.js";import"./FormField-BmvpglBj.js";import"./check-Ds6vsrAM.js";import"./Expandable-p-12RKyp.js";import"./Avatar-Bt6mTxSJ.js";import"./chevron-up-CAo1sqci.js";import"./Dialog-BuFaBB-5.js";import"./Popup-BswC8Krq.js";import"./x-B1faap_l.js";import"./usePopupTarget-BKBEt-IJ.js";import"./useInitialFocus-C4xD0U7i.js";import"./useReturnFocus-taKoHiOj.js";import"./useFocusRedirect-DV_65gtZ.js";import"./Breadcrumbs-DS3lDajt.js";import"./useOverflowListItemMeasure-DzbsMBp3.js";import"./useListItemRegister-wgIUEvL3.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-DJ43H-yV.js";import"./OverflowTooltip-DsXzmYfH.js";import"./useListItemRovingFocus-qc_7XBNm.js";import"./useListItemSelect-Ca8_oWE0.js";import"./chevron-right-small-Ng-H0z5q.js";import"./related-actions-BBat1SFr.js";import"./useOverflowListTarget-CiRWweII.js";import"./Flex-DokmSZrG.js";import"./Table-HoT_wcL0.js";import"./index-DQ1Wqo_y.js";const n=()=>{const[o,t]=c.useState(!1);return r.jsx("div",{children:r.jsx(d,{"aria-label":o?"Hide AI Ingress":"Show AI Ingress",onClick:()=>t(!o),toggled:o})})};n.__RAW__=`import {useState} from 'react';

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
