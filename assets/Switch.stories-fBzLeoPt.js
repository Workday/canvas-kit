import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as C}from"./index-3YbjYt95.js";import{ae as R}from"./index-DN7sUPdc.js";import{S as E,E as d,c as L}from"./union-516MmxwH.js";import{S as D}from"./Specifications-vab9RWMc.js";import{e as c}from"./index-IfJi-UCQ.js";import{F as r}from"./FormField-Dthzkhtb.js";import{S as s}from"./Switch-seYFPNt2.js";import{c as I}from"./cs-CmRirKzJ.js";import{P as M}from"./PrimaryButton-Cm1iit55.js";import{g as _}from"./index-C_4iH04t.js";import{I as a}from"./InformationHighlight-CiAdmVxM.js";import"./iframe-lswLbqVs.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./sparkle-CvCkjYNC.js";import"./types-wqmYQQWa.js";import"./SystemIcon-DDeOvfId.js";import"./Svg-DI2HmC6o.js";import"./px2rem-C0KbprIx.js";import"./components-nOyv3270.js";import"./StatusIndicator-94SD5YfX.js";import"./Text-CgdZGook.js";import"./mergeStyles-BkVe4pjl.js";import"./Box-DjYC49er.js";import"./index-DX07rvw8.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./useConstant-B_SD0x5s.js";import"./flex-Cuz260cd.js";import"./grid-BRvOJudv.js";import"./cornerShape-0B65xCwX.js";import"./Card-D_mI1cNw.js";import"./document-Bmp3YBI-.js";import"./ExternalHyperlink-CeH7YS7T.js";import"./Hyperlink-LIvYMhL6.js";import"./external-link-ChL2h1Cn.js";import"./SecondaryButton-DHjbdpoZ.js";import"./BaseButton-BZR-PzK7.js";import"./Button-oF-qgiso.js";import"./lerna-C2-zBdT5.js";import"./CanvasProvider-D13aAXd2.js";import"./index-B2Oi_uCO.js";import"./Tooltip-BXjnnh68.js";import"./useTooltip-lnxUTfQD.js";import"./getTransformFromPlacement-C1dao2sN.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-6dX7nYYY.js";import"./Popper-2Wa9be-J.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-HSLTuQvI.js";import"./TypeLevelComponents-Dqs-2E_q.js";import"./ColorPicker-znav7D-t.js";import"./ColorInput-PjYTeFhy.js";import"./check-small-BqSDQIle.js";import"./TextInput-CQ_bVEoo.js";import"./types-DXdjelYI.js";import"./check-Ds6vsrAM.js";import"./Expandable-C0bf2ZfO.js";import"./Avatar-gOpuE0vc.js";import"./chevron-up-CAo1sqci.js";import"./Dialog-Cq6rVfAE.js";import"./Popup-CosK2F0q.js";import"./x-B1faap_l.js";import"./usePopupTarget-Chry7B_2.js";import"./useInitialFocus-BQh-SjBq.js";import"./useReturnFocus-CS7UGOqM.js";import"./useFocusRedirect-DmVG_2Wt.js";import"./Breadcrumbs-BP-0QRnW.js";import"./useOverflowListItemMeasure-Ce7kYciL.js";import"./useListItemRegister-ClvSKS70.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-c8D6-MnS.js";import"./OverflowTooltip-U07DNaNq.js";import"./useListItemRovingFocus-DCpENUfF.js";import"./useListItemSelect-DuqySeYP.js";import"./chevron-right-small-Ng-H0z5q.js";import"./related-actions-BBat1SFr.js";import"./useOverflowListTarget-NStVSaTM.js";import"./Flex-CDu4dO4L.js";import"./Table-DqeOvnrO.js";import"./exclamation-circle-BNuxaliX.js";import"./exclamation-triangle-BLgzpFfC.js";import"./info-DJgWrsaO.js";import"./layers-BWn7B7pb.js";const f=()=>{const[n,t]=c.useState(!1),o=i=>{t(i.target.checked)};return e.jsxs(r,{children:[e.jsx(r.Label,{children:"Dark Mode"}),e.jsx(r.Field,{children:e.jsx(r.Input,{as:s,checked:n,onChange:o})})]})};f.__RAW__=`import React from 'react';

import {FormField} from '@workday/canvas-kit-react/form-field';
import {Switch} from '@workday/canvas-kit-react/switch';

export const Basic = () => {
  const [checked, setChecked] = React.useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked);
  };

  return (
    <FormField>
      <FormField.Label>Dark Mode</FormField.Label>
      <FormField.Field>
        <FormField.Input as={Switch} checked={checked} onChange={handleChange} />
      </FormField.Field>
    </FormField>
  );
};
`;const g=()=>{const[n,t]=c.useState(!1),o=i=>{t(i.target.checked)};return e.jsxs(r,{error:"caution",children:[e.jsx(r.Label,{children:"Dark Mode"}),e.jsxs(r.Field,{children:[e.jsx(r.Input,{as:s,checked:n,onChange:o}),e.jsx(r.Hint,{children:"We were unable to activate Dark Mode."})]})]})};g.__RAW__=`import React from 'react';

import {FormField} from '@workday/canvas-kit-react/form-field';
import {Switch} from '@workday/canvas-kit-react/switch';

export const Caution = () => {
  const [checked, setChecked] = React.useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked);
  };

  return (
    <FormField error="caution">
      <FormField.Label>Dark Mode</FormField.Label>
      <FormField.Field>
        <FormField.Input as={Switch} checked={checked} onChange={handleChange} />
        <FormField.Hint>We were unable to activate Dark Mode.</FormField.Hint>
      </FormField.Field>
    </FormField>
  );
};
`;const w=()=>{const[n,t]=c.useState(!1),o=i=>{t(i.target.checked)};return e.jsxs(r,{children:[e.jsx(r.Label,{children:"Dark Mode"}),e.jsx(r.Field,{children:e.jsx(r.Input,{disabled:!0,as:s,checked:n,onChange:o})})]})};w.__RAW__=`import React from 'react';

import {FormField} from '@workday/canvas-kit-react/form-field';
import {Switch} from '@workday/canvas-kit-react/switch';

export const Disabled = () => {
  const [checked, setChecked] = React.useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked);
  };

  return (
    <FormField>
      <FormField.Label>Dark Mode</FormField.Label>
      <FormField.Field>
        <FormField.Input disabled as={Switch} checked={checked} onChange={handleChange} />
      </FormField.Field>
    </FormField>
  );
};
`;const x=()=>{const[n,t]=c.useState(!1),o=i=>{t(i.target.checked)};return e.jsxs(r,{error:"error",children:[e.jsx(r.Label,{children:"Dark Mode"}),e.jsxs(r.Field,{children:[e.jsx(r.Input,{as:s,checked:n,onChange:o}),e.jsx(r.Hint,{children:"We were unable to activate Dark Mode."})]})]})};x.__RAW__=`import React from 'react';

import {FormField} from '@workday/canvas-kit-react/form-field';
import {Switch} from '@workday/canvas-kit-react/switch';

export const Error = () => {
  const [checked, setChecked] = React.useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked);
  };

  return (
    <FormField error="error">
      <FormField.Label>Dark Mode</FormField.Label>
      <FormField.Field>
        <FormField.Input as={Switch} checked={checked} onChange={handleChange} />
        <FormField.Hint>We were unable to activate Dark Mode.</FormField.Hint>
      </FormField.Field>
    </FormField>
  );
};
`;const j=()=>{const[n,t]=c.useState(!1),o=i=>{t(i.target.checked)};return e.jsxs(r,{orientation:"horizontalStart",children:[e.jsx(r.Label,{children:"Dark Mode"}),e.jsx(r.Field,{children:e.jsx(r.Input,{as:s,checked:n,onChange:o})})]})};j.__RAW__=`import React from 'react';

import {FormField} from '@workday/canvas-kit-react/form-field';
import {Switch} from '@workday/canvas-kit-react/switch';

export const LabelPosition = () => {
  const [checked, setChecked] = React.useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked);
  };

  return (
    <FormField orientation="horizontalStart">
      <FormField.Label>Dark Mode</FormField.Label>
      <FormField.Field>
        <FormField.Input as={Switch} checked={checked} onChange={handleChange} />
      </FormField.Field>
    </FormField>
  );
};
`;const B=I({display:"flex",flexDirection:"column",alignItems:"flex-start",gap:_.lg}),y=()=>{const[n,t]=c.useState(!1),o=c.useRef(null),i=v=>{t(v.target.checked)},b=()=>{o.current.focus()};return e.jsxs("div",{className:B,children:[e.jsxs(r,{children:[e.jsx(r.Label,{children:"Dark Mode"}),e.jsx(r,{children:e.jsx(r.Input,{as:s,checked:n,ref:o,onChange:i})})]}),e.jsx(M,{onClick:b,children:"Focus Switch"})]})};y.__RAW__=`import React from 'react';

import {PrimaryButton} from '@workday/canvas-kit-react/button';
import {FormField} from '@workday/canvas-kit-react/form-field';
import {Switch} from '@workday/canvas-kit-react/switch';
import {createStyles} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

const stackStyles = createStyles({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: system.gap.lg,
});

export const RefForwarding = () => {
  const [checked, setChecked] = React.useState(false);
  const ref = React.useRef(null);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked);
  };

  const handleClick = () => {
    ref.current.focus();
  };

  return (
    <div className={stackStyles}>
      <FormField>
        <FormField.Label>Dark Mode</FormField.Label>
        <FormField>
          <FormField.Input as={Switch} checked={checked} ref={ref} onChange={handleChange} />
        </FormField>
      </FormField>
      <PrimaryButton onClick={handleClick}>Focus Switch</PrimaryButton>
    </div>
  );
};
`;function S(n){const t={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",p:"p",pre:"pre",...C(),...n.components};return a||l(),a.Body||l(),a.Icon||l(),a.Link||l(),e.jsxs(e.Fragment,{children:[e.jsx(R,{of:P}),`
`,e.jsxs(t.h1,{id:"canvas-kit-switch-",children:["Canvas Kit Switch ",e.jsx(E,{type:"deprecated"})]}),`
`,e.jsxs(a,{className:"sb-unstyled",variant:"caution",cs:{p:{marginBlock:0}},children:[e.jsx(a.Icon,{}),e.jsx(a.Body,{children:e.jsxs(t.p,{children:[e.jsx(t.code,{children:"Switch"}),` in Main has been deprecated and will be removed in a future major version. Please use
`,e.jsx(t.code,{children:"Switch"})," in Preview instead."]})}),e.jsx(a.Link,{href:"https://workday.github.io/canvas-kit/?path=/docs/preview-inputs-switch--docs",children:e.jsx(t.p,{children:"Switch Docs"})})]}),`
`,e.jsx(t.p,{children:"Switch is a selection control that is used to switch between two potential states."}),`
`,e.jsx(t.p,{children:e.jsx(t.a,{href:"https://design.workday.com/components/inputs/switch",rel:"nofollow",children:"> Workday Design Reference"})}),`
`,e.jsx(t.h2,{id:"installation",children:"Installation"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-sh",children:`yarn add @workday/canvas-kit-react
`})}),`
`,e.jsx(t.h2,{id:"usage",children:"Usage"}),`
`,e.jsx(t.h3,{id:"basic-example",children:"Basic Example"}),`
`,e.jsxs(t.p,{children:["Switch should be used in tandem with ",e.jsx(t.a,{href:"../?path=/docs/components-inputs-form-field--docs",children:"Form Field"}),` to meet
accessibility standards.`]}),`
`,e.jsx(d,{code:f}),`
`,e.jsx(t.h3,{id:"disabled",children:"Disabled"}),`
`,e.jsxs(t.p,{children:["Set the ",e.jsx(t.code,{children:"disabled"})," prop of the Switch to prevent users from interacting with it."]}),`
`,e.jsx(d,{code:w}),`
`,e.jsx(t.h3,{id:"ref-forwarding",children:"Ref Forwarding"}),`
`,e.jsxs(t.p,{children:["Switch supports ",e.jsx(t.a,{href:"https://reactjs.org/docs/forwarding-refs.html",rel:"nofollow",children:"ref forwarding"}),`. It will forward
`,e.jsx(t.code,{children:"ref"})," to its underlying ",e.jsx(t.code,{children:'<input type="checkbox">'})," element."]}),`
`,e.jsx(d,{code:y}),`
`,e.jsx(t.h3,{id:"label-position-horizontal",children:"Label Position Horizontal"}),`
`,e.jsxs(t.p,{children:["Set the ",e.jsx(t.code,{children:"orientation"}),` prop of the Form Field to designate the position of the label relative to the
input component. By default, the orientation will be set to `,e.jsx(t.code,{children:"vertical"}),"."]}),`
`,e.jsx(d,{code:j}),`
`,e.jsx(t.h3,{id:"error-states",children:"Error States"}),`
`,e.jsxs(t.p,{children:["Set the ",e.jsx(t.code,{children:"error"})," prop of the wrapping Form Field to ",e.jsx(t.code,{children:'"caution"'})," or ",e.jsx(t.code,{children:'"error"'}),` to set the Switch to the
Caution or Error state, respectively. You will also need to set the `,e.jsx(t.code,{children:"hintId"})," and ",e.jsx(t.code,{children:"hintText"}),` props on
the Form Field to meet accessibility standards.`]}),`
`,e.jsxs(t.p,{children:["The ",e.jsx(t.code,{children:"error"})," prop may be applied directly to the Switch with a value of ",e.jsx(t.code,{children:"Switch.ErrorType.Caution"}),` or
`,e.jsx(t.code,{children:"Switch.ErrorType.Error"})," if Form Field is not being used."]}),`
`,e.jsx(t.h4,{id:"caution",children:"Caution"}),`
`,e.jsx(d,{code:g}),`
`,e.jsx(t.h4,{id:"error",children:"Error"}),`
`,e.jsx(d,{code:x}),`
`,e.jsx(t.h3,{id:"custom-styles",children:"Custom Styles"}),`
`,e.jsxs(t.p,{children:["Switch supports custom styling via the ",e.jsx(t.code,{children:"cs"}),` prop. For more information, check our
`,e.jsx(t.a,{href:"https://workday.github.io/canvas-kit/?path=/docs/styling-guides-customizing-styles--docs",rel:"nofollow",children:'"How To Customize Styles"'}),"."]}),`
`,e.jsx(t.h2,{id:"component-api",children:"Component API"}),`
`,e.jsx(L,{name:"Switch",fileName:"/react/"}),`
`,e.jsx(t.h2,{id:"specifications",children:"Specifications"}),`
`,e.jsx(D,{file:"./cypress/component/Switch.spec.tsx",initialSpecs:{type:"file",name:"Switch",children:[{type:"describe",name:"Switch",children:[{type:"describe",name:"given the '' story is rendered",children:[{type:"it",name:"should not have any axe errors"},{type:"describe",name:"when clicked",children:[{type:"it",name:"should be checked"}]}]},{type:"describe",name:"given the '' story is rendered",children:[{type:"it",name:"should not have any axe errors"},{type:"describe",name:"when clicked",children:[{type:"it",name:"should be checked"}]}]},{type:"describe",name:"given the '' story is rendered",children:[{type:"it",name:"should not have any axe errors"},{type:"describe",name:"when clicked",children:[{type:"it",name:"should be checked"}]}]},{type:"describe",name:"given the 'Disabled' story is rendered",children:[{type:"it",name:"should not have any axe errors"},{type:"it",name:"should be disabled"}]}]}]},name:"Switch"})]})}function H(n={}){const{wrapper:t}={...C(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(S,{...n})}):S(n)}function l(n,t){throw new x}const P={title:"Components/Inputs/Switch (deprecated)",component:s,tags:["autodocs"],parameters:{docs:{page:H}}},h={render:g},m={render:f},p={render:w},u={render:x},F={render:j},k={render:y};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: CautionExample
}`,...h.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: BasicExample
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: DisabledExample
}`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: ErrorExample
}`,...u.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: LabelPositionExample
}`,...F.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: RefForwardingExample
}`,...k.parameters?.docs?.source}}};const gt=["Caution","Basic","Disabled","Error","LabelPosition","RefForwarding"];export{m as Basic,h as Caution,p as Disabled,u as Error,F as LabelPosition,k as RefForwarding,gt as __namedExportsOrder,P as default};
