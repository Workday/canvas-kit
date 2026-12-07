import{j as r}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as p}from"./index-3YbjYt95.js";import{ae as l}from"./index-Dba0sRsx.js";import{E as a,c as g}from"./union-Dqraecb_.js";import{r as c}from"./index-IfJi-UCQ.js";import{A as d}from"./AIIngressButton-CVHpe86X.js";import{c as u}from"./cs-CmRirKzJ.js";import{p as I,c as x}from"./index-C_4iH04t.js";import"./iframe-nZ7P_sKn.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./sparkle-CvCkjYNC.js";import"./types-wqmYQQWa.js";import"./SystemIcon-B4g5hjQB.js";import"./Svg-B20tYDP9.js";import"./px2rem-C0KbprIx.js";import"./components-BR4N-qfR.js";import"./StatusIndicator-Z1oJdK_Z.js";import"./Text-x3w3-OGa.js";import"./mergeStyles-Dh8lvIOW.js";import"./Box-Cz5ONYpM.js";import"./index-DX07rvw8.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./useConstant-B_SD0x5s.js";import"./flex-Dd8h2nKU.js";import"./grid-DW08JWZp.js";import"./cornerShape-DHNkCc8i.js";import"./Card-ByfCQxBS.js";import"./document-Bmp3YBI-.js";import"./ExternalHyperlink-B8VrJYex.js";import"./Hyperlink-izuAB8aB.js";import"./external-link-ChL2h1Cn.js";import"./SecondaryButton-DUk_6Ezc.js";import"./BaseButton-D8l_paKT.js";import"./Button-6lTF9p6Z.js";import"./lerna-C55pO7uj.js";import"./CanvasProvider-CH6XHlG3.js";import"./index-B2Oi_uCO.js";import"./Tooltip-BurqZrb2.js";import"./useTooltip-BlSx-DzU.js";import"./getTransformFromPlacement-Bv7lLRof.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-DTo0wg-2.js";import"./Popper-D7LRaekc.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-Doo-NFx5.js";import"./TypeLevelComponents-BzeIF4h0.js";import"./ColorPicker-oZSATfPH.js";import"./ColorInput-BKZlo6Zf.js";import"./check-small-BqSDQIle.js";import"./TextInput-ChynAcOi.js";import"./types-DXdjelYI.js";import"./FormField-DBzwKA43.js";import"./check-Ds6vsrAM.js";import"./Expandable-CxYlhOhH.js";import"./Avatar-C9bV3T0Y.js";import"./chevron-up-CAo1sqci.js";import"./Dialog-WVRutgdn.js";import"./Popup-ZdEk8yzA.js";import"./x-B1faap_l.js";import"./usePopupTarget-jFe3_USZ.js";import"./useInitialFocus-Cv7MZHiJ.js";import"./useReturnFocus-CLW3QuxK.js";import"./useFocusRedirect-CAmauhXN.js";import"./Breadcrumbs-B_gz7QVe.js";import"./useOverflowListItemMeasure-C78ukYTa.js";import"./useListItemRegister-VTg2LdRi.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-BPTv59MJ.js";import"./OverflowTooltip-D5feMWoL.js";import"./useListItemRovingFocus-cymOMtWK.js";import"./useListItemSelect-B6tAUMp0.js";import"./chevron-right-small-Ng-H0z5q.js";import"./related-actions-BBat1SFr.js";import"./useOverflowListTarget-D-DL_BEh.js";import"./Flex-DshVXvJL.js";import"./Table-C3de2RVL.js";import"./index-DQ1Wqo_y.js";const n=()=>{const[o,t]=c.useState(!1);return r.jsx("div",{children:r.jsx(d,{"aria-label":o?"Hide AI Ingress":"Show AI Ingress",onClick:()=>t(!o),toggled:o})})};n.__RAW__=`import {useState} from 'react';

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
