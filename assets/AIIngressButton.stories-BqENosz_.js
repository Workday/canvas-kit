import{j as r}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as p}from"./index-3YbjYt95.js";import{ae as l}from"./index-DDNpHSgo.js";import{E as a,c as g}from"./union-__KwQskw.js";import{r as c}from"./index-IfJi-UCQ.js";import{A as d}from"./AIIngressButton-CNexBtCU.js";import{a as u}from"./cs-Dd8HC6uL.js";import{p as I}from"./padding-5dj7qfRs.js";import{c as x}from"./index-BOUtKXIx.js";import"./iframe-DPb-2n-i.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./sparkle-BslGVtot.js";import"./SystemIcon-ByCc98-g.js";import"./Svg-CJfJ6HfB.js";import"./px2rem-C0KbprIx.js";import"./components-B3vWszzV.js";import"./StatusIndicator-6yjDOyZ0.js";import"./Text-CndreLNL.js";import"./mergeStyles-CM7jwvOo.js";import"./Box-DcJw1WMC.js";import"./index-CjRKx2l9.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./useConstant-B_SD0x5s.js";import"./flex-BRSVrjeE.js";import"./grid-D0QC8MFa.js";import"./cornerShape-bQjISLlb.js";import"./shape-VKa7qdny.js";import"./Card-DveVSS_X.js";import"./document-DzsVpWm5.js";import"./ExternalHyperlink-CX3UNgr-.js";import"./Hyperlink-DhkkOJwf.js";import"./external-link-CdxE1aOD.js";import"./SecondaryButton-CJEtXOOb.js";import"./BaseButton-B_vMsMag.js";import"./Button-Cphhqpdp.js";import"./gap-BWoDSg_j.js";import"./type-Ca0CdkFB.js";import"./lerna-BNwu13h0.js";import"./CanvasProvider-Bm5TVIq9.js";import"./palette-C5_1-fXM.js";import"./Tooltip-DoM63pz8.js";import"./useTooltip-CLC97ZjR.js";import"./getTransformFromPlacement-D0Gm-7Kz.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-C-OFmXbY.js";import"./Popper-CMK4Opjl.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-DHIsmJZ2.js";import"./depth-oIeCmrEF.js";import"./size-CZPPovtQ.js";import"./TypeLevelComponents-BVyF9T-V.js";import"./ColorPicker-iNuv00DU.js";import"./ColorInput-c_k6gvSB.js";import"./check-small-CBwIpb4a.js";import"./TextInput-ekF0EM3L.js";import"./types-DXdjelYI.js";import"./FormField-BRWdGMm6.js";import"./check-Db6gyT_Z.js";import"./Expandable-DQ-xGTjB.js";import"./Avatar-mFLHmWTo.js";import"./chevron-up-lwnM32Mx.js";import"./Dialog-CzIOvK8o.js";import"./Popup-CaHAplYf.js";import"./x-cwMen_uh.js";import"./usePopupTarget-Cd0mDkQK.js";import"./useInitialFocus-C-EaYkef.js";import"./useReturnFocus-9Byjua6U.js";import"./useFocusRedirect-B_qVyOxn.js";import"./Breadcrumbs-BroQ9LFp.js";import"./useOverflowListItemMeasure-D8yAzd0N.js";import"./useListItemRegister-CDXaShZp.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-BTm-puC6.js";import"./OverflowTooltip-CzquRaWB.js";import"./useListItemRovingFocus-OaEZvxWE.js";import"./useListItemSelect-sXLNEtQw.js";import"./chevron-right-small-A7v_1Sr1.js";import"./related-actions-BQSkzjZR.js";import"./useOverflowListTarget-B-s0ikuW.js";import"./Flex-CxY4zsFI.js";import"./Table-ChAPMd2N.js";import"./index-DQ1Wqo_y.js";const n=()=>{const[o,t]=c.useState(!1);return r.jsx("div",{children:r.jsx(d,{"aria-label":o?"Hide AI Ingress":"Show AI Ingress",onClick:()=>t(!o),toggled:o})})};n.__RAW__=`import {useState} from 'react';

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
}`,...s.parameters?.docs?.source}}};const tt=["Basic","Inverse"];export{e as Basic,s as Inverse,tt as __namedExportsOrder,f as default};
