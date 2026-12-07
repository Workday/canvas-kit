import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as h}from"./index-3YbjYt95.js";import{ae as b}from"./index-DN7sUPdc.js";import{S as u,E as p,c as j}from"./union-516MmxwH.js";import"./index-IfJi-UCQ.js";import{L as i}from"./LabelText-Cyznz_E1.js";import{c as f}from"./cs-CmRirKzJ.js";import{g,p as v,c as L}from"./index-C_4iH04t.js";import{I as o}from"./InformationHighlight-CiAdmVxM.js";import"./iframe-lswLbqVs.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./sparkle-CvCkjYNC.js";import"./types-wqmYQQWa.js";import"./SystemIcon-DDeOvfId.js";import"./Svg-DI2HmC6o.js";import"./px2rem-C0KbprIx.js";import"./components-nOyv3270.js";import"./StatusIndicator-94SD5YfX.js";import"./Text-CgdZGook.js";import"./mergeStyles-BkVe4pjl.js";import"./Box-DjYC49er.js";import"./index-DX07rvw8.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./useConstant-B_SD0x5s.js";import"./flex-Cuz260cd.js";import"./grid-BRvOJudv.js";import"./cornerShape-0B65xCwX.js";import"./Card-D_mI1cNw.js";import"./document-Bmp3YBI-.js";import"./ExternalHyperlink-CeH7YS7T.js";import"./Hyperlink-LIvYMhL6.js";import"./external-link-ChL2h1Cn.js";import"./SecondaryButton-DHjbdpoZ.js";import"./BaseButton-BZR-PzK7.js";import"./Button-oF-qgiso.js";import"./lerna-C2-zBdT5.js";import"./CanvasProvider-D13aAXd2.js";import"./index-B2Oi_uCO.js";import"./Tooltip-BXjnnh68.js";import"./useTooltip-lnxUTfQD.js";import"./getTransformFromPlacement-C1dao2sN.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-6dX7nYYY.js";import"./Popper-2Wa9be-J.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-HSLTuQvI.js";import"./TypeLevelComponents-Dqs-2E_q.js";import"./ColorPicker-znav7D-t.js";import"./ColorInput-PjYTeFhy.js";import"./check-small-BqSDQIle.js";import"./TextInput-CQ_bVEoo.js";import"./types-DXdjelYI.js";import"./FormField-Dthzkhtb.js";import"./check-Ds6vsrAM.js";import"./Expandable-C0bf2ZfO.js";import"./Avatar-gOpuE0vc.js";import"./chevron-up-CAo1sqci.js";import"./Dialog-Cq6rVfAE.js";import"./Popup-CosK2F0q.js";import"./x-B1faap_l.js";import"./usePopupTarget-Chry7B_2.js";import"./useInitialFocus-BQh-SjBq.js";import"./useReturnFocus-CS7UGOqM.js";import"./useFocusRedirect-DmVG_2Wt.js";import"./Breadcrumbs-BP-0QRnW.js";import"./useOverflowListItemMeasure-Ce7kYciL.js";import"./useListItemRegister-ClvSKS70.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-c8D6-MnS.js";import"./OverflowTooltip-U07DNaNq.js";import"./useListItemRovingFocus-DCpENUfF.js";import"./useListItemSelect-DuqySeYP.js";import"./chevron-right-small-Ng-H0z5q.js";import"./related-actions-BBat1SFr.js";import"./useOverflowListTarget-NStVSaTM.js";import"./Flex-CDu4dO4L.js";import"./Table-DqeOvnrO.js";import"./exclamation-circle-BNuxaliX.js";import"./exclamation-triangle-BLgzpFfC.js";import"./info-DJgWrsaO.js";import"./layers-BWn7B7pb.js";const d=()=>e.jsx(i,{children:"Label"});d.__RAW__=`import React from 'react';

import {LabelText} from '@workday/canvas-kit-react/text';

export const Basic = () => <LabelText>Label</LabelText>;
`;const c=()=>e.jsx(i,{cursor:"pointer",children:"Label with Pointer"});c.__RAW__=`import React from 'react';

import {LabelText} from '@workday/canvas-kit-react/text';

export const Cursor = () => <LabelText cursor="pointer">Label with Pointer</LabelText>;
`;const y=f({backgroundColor:L.brand.accent.primary,padding:v.md,marginBlockStart:g.md}),l=()=>e.jsxs("div",{children:[e.jsx(i,{disabled:!0,children:"Disabled Label"}),e.jsx("div",{className:y,children:e.jsx(i,{disabled:!0,variant:"inverse",children:"Disabled Inverse Label"})})]});l.__RAW__=`import {LabelText} from '@workday/canvas-kit-react/text';
import {createStyles} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

const inverseBackground = createStyles({
  backgroundColor: system.color.brand.accent.primary,
  padding: system.padding.md,
  marginBlockStart: system.gap.md,
});

export const Disabled = () => {
  return (
    <div>
      <LabelText disabled>Disabled Label</LabelText>
      <div className={inverseBackground}>
        <LabelText disabled variant="inverse">
          Disabled Inverse Label
        </LabelText>
      </div>
    </div>
  );
};
`;function x(t){const r={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...h(),...t.components};return o||a("InformationHighlight",!1),o.Body||a("InformationHighlight.Body",!0),o.Icon||a("InformationHighlight.Icon",!0),o.Link||a("InformationHighlight.Link",!0),e.jsxs(e.Fragment,{children:[e.jsx(b,{of:T}),`
`,e.jsxs(r.h1,{id:"canvas-kit-label-text-",children:["Canvas Kit Label Text ",e.jsx(u,{type:"deprecated"})]}),`
`,e.jsxs(o,{className:"sb-unstyled",variant:"caution",cs:{p:{marginBlock:0}},children:[e.jsx(o.Icon,{}),e.jsx(o.Body,{children:e.jsxs(r.p,{children:[e.jsx(r.code,{children:"LabelText"}),` has been deprecated and will be removed in a future major version. Please use
`,e.jsx(r.code,{children:"FormField.Label"})," instead."]})}),e.jsx(o.Link,{href:"https://workday.github.io/canvas-kit/?path=/story/components-inputs-form-field--docs",children:e.jsx(r.p,{children:"Form Field Docs"})})]}),`
`,e.jsxs(r.p,{children:[e.jsx(r.code,{children:"LabelText"})," provides a simple way to render a label with built-in support for Canvas type tokens."]}),`
`,e.jsx(r.h2,{id:"installation",children:"Installation"}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-sh",children:`yarn add @workday/canvas-kit-react
`})}),`
`,e.jsx(r.h2,{id:"usage",children:"Usage"}),`
`,e.jsx(r.h3,{id:"basic-example",children:"Basic Example"}),`
`,e.jsxs(r.p,{children:[e.jsx(r.code,{children:"LabelText"})," renders a ",e.jsx(r.code,{children:"<label>"})," element. This component is deprecated in favor of ",e.jsx(r.code,{children:"FormField.Label"}),`
since it should be used in tandem with form elements.`]}),`
`,e.jsx(p,{code:d}),`
`,e.jsx(r.h3,{id:"cursor",children:"Cursor"}),`
`,e.jsxs(r.p,{children:["Set the ",e.jsx(r.code,{children:"cursor"}),` prop to render a particular cursor when the mouse pointer is hovering over the
label.`]}),`
`,e.jsx(p,{code:c}),`
`,e.jsx(r.h3,{id:"disabled",children:"Disabled"}),`
`,e.jsxs(r.p,{children:["Set the ",e.jsx(r.code,{children:"disabled"}),` prop to provide a visual cue that the label and its associated element are
disabled.`]}),`
`,e.jsx(p,{code:l}),`
`,e.jsx(r.h2,{id:"component-api",children:"Component API"}),`
`,e.jsx(j,{name:"LabelText",fileName:"/react/text/"})]})}function k(t={}){const{wrapper:r}={...h(),...t.components};return r?e.jsx(r,{...t,children:e.jsx(x,{...t})}):x(t)}function a(t,r){throw new Error("Expected "+(r?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}const T={title:"Components/Text/Label Text (deprecated)",component:i,tags:["autodocs"],parameters:{docs:{page:k}}},s={render:d},n={render:c},m={render:l};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: BasicExample
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: CursorExample
}`,...n.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: DisabledExample
}`,...m.parameters?.docs?.source}}};const ar=["Basic","Cursor","Disabled"];export{s as Basic,n as Cursor,m as Disabled,ar as __namedExportsOrder,T as default};
