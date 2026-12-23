import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as B}from"./index-3YbjYt95.js";import{ae as D}from"./index-CIlhpcLl.js";import{E as s,c as M}from"./union-vKlaw9nM.js";import{S as T}from"./Specifications-ZoyqcKHH.js";import{e as i}from"./index-IfJi-UCQ.js";import{F as t}from"./FormField-BQ4Z2W2J.js";import{C as l}from"./ColorInput-dcKC727D.js";import{a as P}from"./cs-Dd8HC6uL.js";import{P as q}from"./PrimaryButton-BMGwu1js.js";import{g as H}from"./gap-BWoDSg_j.js";import{S as A}from"./TypeLevelComponents-p2R3NjUG.js";import"./iframe-BOCtGDqT.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./sparkle-CwFsv9I2.js";import"./SystemIcon-BMoVjns7.js";import"./Svg-Cy_YpL17.js";import"./px2rem-C0KbprIx.js";import"./components-RKAKTu-n.js";import"./StatusIndicator-A9f2uiwv.js";import"./Text-CMBdxoI4.js";import"./mergeStyles-BnWWTFNq.js";import"./Box-BCoC-v30.js";import"./index-J-LHz1mZ.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./useConstant-B_SD0x5s.js";import"./flex-DqxAu2BL.js";import"./grid-BOUhpstp.js";import"./cornerShape-EDRPZOzF.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./Card-CfJjQrDN.js";import"./document-vu0DEHRt.js";import"./ExternalHyperlink-VAuVad3T.js";import"./Hyperlink-DZTnwF5f.js";import"./external-link-BxWb1Wsv.js";import"./SecondaryButton-CX0OggPO.js";import"./BaseButton-Dd1qvSQB.js";import"./Button-CYVjs8LF.js";import"./index-BOUtKXIx.js";import"./type-Ca0CdkFB.js";import"./lerna-BHfrh048.js";import"./CanvasProvider-c2BPZ9qm.js";import"./palette-C5_1-fXM.js";import"./Tooltip-Dv-2SiJO.js";import"./useTooltip-DKDD0uGM.js";import"./getTransformFromPlacement-BCTotoVu.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-iIa1eIpa.js";import"./Popper-BqYJjvcq.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-Cs1n3Wv1.js";import"./depth-oIeCmrEF.js";import"./size-CZPPovtQ.js";import"./ColorPicker-Cstq9z3E.js";import"./check-Cl2_T5pt.js";import"./Expandable-BCI5-4e7.js";import"./Avatar-DnrhVcDh.js";import"./chevron-up-DSCn7Ga-.js";import"./Dialog-Du072PSw.js";import"./Popup-D6HAq0au.js";import"./x-DZMR_id7.js";import"./usePopupTarget-nA7R1HZy.js";import"./useInitialFocus-DZ_oxjeU.js";import"./useReturnFocus-CjpqtScl.js";import"./useFocusRedirect-D-Ei1gg_.js";import"./Breadcrumbs-BTS1r9E7.js";import"./useOverflowListItemMeasure-DRpG-PxZ.js";import"./useListItemRegister-B8I2ZRXX.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-YgjysiRx.js";import"./OverflowTooltip-D9W3UZ0y.js";import"./useListItemRovingFocus-Cfi2Nstv.js";import"./useListItemSelect-GWXeP4tt.js";import"./chevron-right-small-iNJ6SysK.js";import"./related-actions-B-wI4WYN.js";import"./useOverflowListTarget-B9d1VDUZ.js";import"./Flex-ZENNooha.js";import"./Table-Bptw7-MZ.js";import"./check-small-b-mK6DdX.js";import"./TextInput-C4MA9TIv.js";import"./types-DXdjelYI.js";const k=()=>{const[n,r]=i.useState(""),o=a=>{r(a.target.value)};return e.jsxs(t,{children:[e.jsx(t.Label,{children:"Background Color"}),e.jsx(t.Field,{children:e.jsx(t.Input,{as:l,onChange:o,value:n})})]})};k.__RAW__=`import React from 'react';

import {ColorInput} from '@workday/canvas-kit-react/color-picker';
import {FormField} from '@workday/canvas-kit-react/form-field';

export const Basic = () => {
  const [value, setValue] = React.useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  return (
    <FormField>
      <FormField.Label>Background Color</FormField.Label>
      <FormField.Field>
        <FormField.Input as={ColorInput} onChange={handleChange} value={value} />
      </FormField.Field>
    </FormField>
  );
};
`;const b=()=>{const[n,r]=i.useState(""),o=a=>{r(a.target.value)};return e.jsxs(t,{error:"caution",children:[e.jsx(t.Label,{children:"Background Color"}),e.jsxs(t.Field,{children:[e.jsx(t.Input,{as:l,onChange:o,value:n}),e.jsx(t.Hint,{children:"Please select a background color."})]})]})};b.__RAW__=`import React from 'react';

import {ColorInput} from '@workday/canvas-kit-react/color-picker';
import {FormField} from '@workday/canvas-kit-react/form-field';

export const Caution = () => {
  const [value, setValue] = React.useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  return (
    <FormField error="caution">
      <FormField.Label>Background Color</FormField.Label>
      <FormField.Field>
        <FormField.Input as={ColorInput} onChange={handleChange} value={value} />
        <FormField.Hint>Please select a background color.</FormField.Hint>
      </FormField.Field>
    </FormField>
  );
};
`;const w=()=>{const[n,r]=i.useState(""),o=a=>{r(a.target.value)};return e.jsxs(t,{children:[e.jsx(t.Label,{children:"Background Color"}),e.jsx(t.Field,{children:e.jsx(t.Input,{as:l,onChange:o,showCheck:!0,value:n})})]})};w.__RAW__=`import React from 'react';

import {ColorInput} from '@workday/canvas-kit-react/color-picker';
import {FormField} from '@workday/canvas-kit-react/form-field';

export const Checked = () => {
  const [value, setValue] = React.useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  return (
    <FormField>
      <FormField.Label>Background Color</FormField.Label>
      <FormField.Field>
        <FormField.Input as={ColorInput} onChange={handleChange} showCheck={true} value={value} />
      </FormField.Field>
    </FormField>
  );
};
`;const j=()=>{const[n,r]=i.useState(""),o=a=>{r(a.target.value)};return e.jsxs(t,{children:[e.jsx(t.Label,{children:"Background Color"}),e.jsx(t.Field,{children:e.jsx(t.Input,{as:l,disabled:!0,onChange:o,value:n})})]})};j.__RAW__=`import React from 'react';

import {ColorInput} from '@workday/canvas-kit-react/color-picker';
import {FormField} from '@workday/canvas-kit-react/form-field';

export const Disabled = () => {
  const [value, setValue] = React.useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  return (
    <FormField>
      <FormField.Label>Background Color</FormField.Label>
      <FormField.Field>
        <FormField.Input as={ColorInput} disabled onChange={handleChange} value={value} />
      </FormField.Field>
    </FormField>
  );
};
`;const I=()=>{const[n,r]=i.useState(""),o=a=>{r(a.target.value)};return e.jsxs(t,{error:"error",children:[e.jsx(t.Label,{children:"Background Color"}),e.jsxs(t.Field,{children:[e.jsx(t.Input,{as:l,onChange:o,value:n}),e.jsx(t.Hint,{children:"Please select a background color."})]})]})};I.__RAW__=`import React from 'react';

import {ColorInput} from '@workday/canvas-kit-react/color-picker';
import {FormField} from '@workday/canvas-kit-react/form-field';

export const Error = () => {
  const [value, setValue] = React.useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  return (
    <FormField error="error">
      <FormField.Label>Background Color</FormField.Label>
      <FormField.Field>
        <FormField.Input as={ColorInput} onChange={handleChange} value={value} />
        <FormField.Hint>Please select a background color.</FormField.Hint>
      </FormField.Field>
    </FormField>
  );
};
`;const S=()=>{const[n,r]=i.useState(""),o=a=>{r(a.target.value)};return e.jsxs(t,{cs:{width:"100%"},children:[e.jsx(t.Label,{children:"Background Color"}),e.jsx(t.Field,{children:e.jsx(t.Input,{cs:{width:"100%"},as:l,onChange:o,value:n})})]})};S.__RAW__=`import React from 'react';

import {ColorInput} from '@workday/canvas-kit-react/color-picker';
import {FormField} from '@workday/canvas-kit-react/form-field';

export const Grow = () => {
  const [value, setValue] = React.useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  return (
    <FormField cs={{width: '100%'}}>
      <FormField.Label>Background Color</FormField.Label>
      <FormField.Field>
        <FormField.Input
          cs={{width: '100%'}}
          as={ColorInput}
          onChange={handleChange}
          value={value}
        />
      </FormField.Field>
    </FormField>
  );
};
`;const R=()=>{const[n,r]=i.useState(""),o=a=>{r(a.target.value)};return e.jsxs(t,{orientation:"horizontalStart",children:[e.jsx(t.Label,{children:"Background Color"}),e.jsx(t.Field,{children:e.jsx(t.Input,{as:l,onChange:o,value:n})})]})};R.__RAW__=`import React from 'react';

import {ColorInput} from '@workday/canvas-kit-react/color-picker';
import {FormField} from '@workday/canvas-kit-react/form-field';

export const LabelPosition = () => {
  const [value, setValue] = React.useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  return (
    <FormField orientation="horizontalStart">
      <FormField.Label>Background Color</FormField.Label>
      <FormField.Field>
        <FormField.Input as={ColorInput} onChange={handleChange} value={value} />
      </FormField.Field>
    </FormField>
  );
};
`;const W=P({display:"flex",flexDirection:"column",alignItems:"flex-start",gap:H.lg}),L=()=>{const[n,r]=i.useState(""),o=i.useRef(null),a=y=>{r(y.target.value)},C=()=>{o.current.focus()};return e.jsxs("div",{className:W,children:[e.jsxs(t,{children:[e.jsx(t.Label,{children:"Background Color"}),e.jsx(t.Field,{children:e.jsx(t.Input,{as:l,onChange:a,ref:o,value:n})})]}),e.jsx(q,{onClick:C,children:"Focus Color Input"})]})};L.__RAW__=`import React from 'react';

import {PrimaryButton} from '@workday/canvas-kit-react/button';
import {ColorInput} from '@workday/canvas-kit-react/color-picker';
import {FormField} from '@workday/canvas-kit-react/form-field';
import {createStyles} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

const stackStyles = createStyles({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: system.gap.lg,
});

export const RefForwarding = () => {
  const [value, setValue] = React.useState('');
  const ref = React.useRef(null);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  const handleClick = () => {
    ref.current.focus();
  };

  return (
    <div className={stackStyles}>
      <FormField>
        <FormField.Label>Background Color</FormField.Label>
        <FormField.Field>
          <FormField.Input as={ColorInput} onChange={handleChange} ref={ref} value={value} />
        </FormField.Field>
      </FormField>
      <PrimaryButton onClick={handleClick}>Focus Color Input</PrimaryButton>
    </div>
  );
};
`;const V=()=>{const[n,r]=i.useState(""),o=a=>{r(a.target.value)};return e.jsxs(t,{isRequired:!0,children:[e.jsx(t.Label,{children:"Background Color"}),e.jsx(t.Field,{children:e.jsx(t.Input,{as:l,onChange:o,value:n})})]})};V.__RAW__=`import React from 'react';

import {ColorInput} from '@workday/canvas-kit-react/color-picker';
import {FormField} from '@workday/canvas-kit-react/form-field';

export const Required = () => {
  const [value, setValue] = React.useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  return (
    <FormField isRequired={true}>
      <FormField.Label>Background Color</FormField.Label>
      <FormField.Field>
        <FormField.Input as={ColorInput} onChange={handleChange} value={value} />
      </FormField.Field>
    </FormField>
  );
};
`;const $=P({display:"flex",flexDirection:"column",alignItems:"flex-start",gap:H.lg}),_=()=>{const[n,r]=i.useState(""),[o,a]=i.useState(""),C=f=>{r(f.target.value)},y=f=>{a(f)};return e.jsxs("div",{className:$,children:[e.jsxs(t,{children:[e.jsx(t.Label,{children:"Background Color"}),e.jsx(t.Field,{children:e.jsx(t.Input,{as:l,onChange:C,onValidColorChange:y,value:n})})]}),e.jsxs(A,{size:"large",children:["Last valid color: ",o]})]})};_.__RAW__=`import React from 'react';

import {ColorInput} from '@workday/canvas-kit-react/color-picker';
import {FormField} from '@workday/canvas-kit-react/form-field';
import {Subtext} from '@workday/canvas-kit-react/text';
import {createStyles} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

const stackStyles = createStyles({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: system.gap.lg,
});

export const ValidColorChange = () => {
  const [value, setValue] = React.useState('');
  const [validColor, setValidColor] = React.useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  const handleValidColorChange = (color: string) => {
    setValidColor(color);
  };

  return (
    <div className={stackStyles}>
      <FormField>
        <FormField.Label>Background Color</FormField.Label>
        <FormField.Field>
          <FormField.Input
            as={ColorInput}
            onChange={handleChange}
            onValidColorChange={handleValidColorChange}
            value={value}
          />
        </FormField.Field>
      </FormField>
      <Subtext size="large">Last valid color: {validColor}</Subtext>
    </div>
  );
};
`;function E(n){const r={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",p:"p",pre:"pre",...B(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(D,{of:G}),`
`,e.jsx(r.h1,{id:"canvas-kit-color-input",children:"Canvas Kit Color Input"}),`
`,e.jsx(r.p,{children:"Color Input lets a user specify a color by entering a hexadecimal value into a text field."}),`
`,e.jsx(r.p,{children:e.jsx(r.a,{href:"https://design.workday.com/components/inputs/color-input",rel:"nofollow",children:"> Workday Design Reference"})}),`
`,e.jsx(r.h2,{id:"installation",children:"Installation"}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-sh",children:`yarn add @workday/canvas-kit-react
`})}),`
`,e.jsx(r.h2,{id:"usage",children:"Usage"}),`
`,e.jsx(r.h3,{id:"basic-example",children:"Basic Example"}),`
`,e.jsxs(r.p,{children:["Color Input should be used in tandem with ",e.jsx(r.a,{href:"../?path=/docs/components-inputs-form-field--docs",children:"Form Field"}),` to meet
accessibility standards.`]}),`
`,e.jsx(s,{code:k}),`
`,e.jsx(r.h3,{id:"disabled",children:"Disabled"}),`
`,e.jsxs(r.p,{children:["Set the ",e.jsx(r.code,{children:"disabled"})," prop of the Color Input to prevent users from interacting with it."]}),`
`,e.jsx(s,{code:j}),`
`,e.jsx(r.h3,{id:"checked",children:"Checked"}),`
`,e.jsxs(r.p,{children:["Set the ",e.jsx(r.code,{children:"showCheck"})," prop of the Color Input to display a check icon in the swatch."]}),`
`,e.jsx(s,{code:w}),`
`,e.jsx(r.h3,{id:"ref-forwarding",children:"Ref Forwarding"}),`
`,e.jsxs(r.p,{children:["Color Input supports ",e.jsx(r.a,{href:"https://reactjs.org/docs/forwarding-refs.html",rel:"nofollow",children:"ref forwarding"}),`. It will
forward `,e.jsx(r.code,{children:"ref"})," to its underlying ",e.jsx(r.code,{children:'<input type="text">'})," element."]}),`
`,e.jsx(s,{code:L}),`
`,e.jsx(r.h3,{id:"valid-color-change-callback",children:"Valid Color Change Callback"}),`
`,e.jsxs(r.p,{children:["Set the ",e.jsx(r.code,{children:"onValidColorChange"}),` prop of the Color Input to set a callback for when a valid hex color is
provided.`]}),`
`,e.jsxs(r.p,{children:[`The color passed to the callback will be prefixed with a hash and expanded if necessary. For
example, `,e.jsx(r.code,{children:"03F"})," would be converted to ",e.jsx(r.code,{children:"#0033FF"}),"."]}),`
`,e.jsx(s,{code:_}),`
`,e.jsx(r.h3,{id:"grow",children:"Grow"}),`
`,e.jsxs(r.p,{children:["Set the ",e.jsx(r.code,{children:"grow"})," prop of the wrapping Form Field to ",e.jsx(r.code,{children:"true"}),` to configure the Color Input to expand to
the width of its container.`]}),`
`,e.jsx(s,{code:S}),`
`,e.jsxs(r.p,{children:["The ",e.jsx(r.code,{children:"grow"})," prop may also be applied directly to the Color Input if Form Field is not being used."]}),`
`,e.jsx(r.h3,{id:"label-position-horizontal",children:"Label Position Horizontal"}),`
`,e.jsxs(r.p,{children:["Set the ",e.jsx(r.code,{children:"orientation"}),` prop of the Form Field to designate the position of the label relative to the
input component. By default, the orientation will be set to `,e.jsx(r.code,{children:"vertical"}),"."]}),`
`,e.jsx(s,{code:R}),`
`,e.jsx(r.h3,{id:"required",children:"Required"}),`
`,e.jsxs(r.p,{children:["Set the ",e.jsx(r.code,{children:"required"})," prop of the wrapping Form Field to ",e.jsx(r.code,{children:"true"}),` to indicate that the field is required.
Labels for required fields are suffixed by a red asterisk.`]}),`
`,e.jsx(s,{code:V}),`
`,e.jsx(r.h3,{id:"error-states",children:"Error States"}),`
`,e.jsxs(r.p,{children:["Set the ",e.jsx(r.code,{children:"error"})," prop of the wrapping Form Field to ",e.jsx(r.code,{children:'"caution"'})," or ",e.jsx(r.code,{children:'"error"'}),` to set the Color Input
to the Caution or Error state, respectively. You will also need to set the `,e.jsx(r.code,{children:"hintId"})," and ",e.jsx(r.code,{children:"hintText"}),`
props on the Form Field to meet accessibility standards.`]}),`
`,e.jsx(r.h4,{id:"caution",children:"Caution"}),`
`,e.jsx(s,{code:b}),`
`,e.jsx(r.h4,{id:"error",children:"Error"}),`
`,e.jsx(s,{code:I}),`
`,e.jsx(r.h2,{id:"component-api",children:"Component API"}),`
`,e.jsx(M,{name:"ColorInput",fileName:"/react/"}),`
`,e.jsx(r.h2,{id:"specifications",children:"Specifications"}),`
`,e.jsx(T,{file:"./cypress/component/ColorPicker.spec.tsx",initialSpecs:{type:"file",name:"ColorPicker",children:[{type:"describe",name:"ColorInput",children:[{type:"describe",name:"given the '' example is rendered",children:[{type:"it",name:"should not have any axe errors"},{type:"describe",name:"when clicked",children:[{type:"it",name:"should be focused"}]},{type:"describe",name:"when provided a 6 digit hex value",children:[{type:"it",name:"should reflect the hex value"}]},{type:"describe",name:"when provided a 3 digit hex",children:[{type:"it",name:"should reflect the hex value"}]},{type:"describe",name:"when provided a hex with a hash",children:[{type:"it",name:"should strip the hash from the hex value"}]},{type:"describe",name:"when provided a hex with more than 6 characters",children:[{type:"it",name:"should truncate the value to a length of 6"}]}]},{type:"describe",name:"given the '' example is rendered",children:[{type:"it",name:"should not have any axe errors"},{type:"describe",name:"when clicked",children:[{type:"it",name:"should be focused"}]},{type:"describe",name:"when provided a 6 digit hex value",children:[{type:"it",name:"should reflect the hex value"}]},{type:"describe",name:"when provided a 3 digit hex",children:[{type:"it",name:"should reflect the hex value"}]},{type:"describe",name:"when provided a hex with a hash",children:[{type:"it",name:"should strip the hash from the hex value"}]},{type:"describe",name:"when provided a hex with more than 6 characters",children:[{type:"it",name:"should truncate the value to a length of 6"}]}]},{type:"describe",name:"given the '' example is rendered",children:[{type:"it",name:"should not have any axe errors"},{type:"describe",name:"when clicked",children:[{type:"it",name:"should be focused"}]},{type:"describe",name:"when provided a 6 digit hex value",children:[{type:"it",name:"should reflect the hex value"}]},{type:"describe",name:"when provided a 3 digit hex",children:[{type:"it",name:"should reflect the hex value"}]},{type:"describe",name:"when provided a hex with a hash",children:[{type:"it",name:"should strip the hash from the hex value"}]},{type:"describe",name:"when provided a hex with more than 6 characters",children:[{type:"it",name:"should truncate the value to a length of 6"}]}]},{type:"describe",name:"given the '' example is rendered",children:[{type:"it",name:"should not have any axe errors"},{type:"describe",name:"when clicked",children:[{type:"it",name:"should be focused"}]},{type:"describe",name:"when provided a 6 digit hex value",children:[{type:"it",name:"should reflect the hex value"}]},{type:"describe",name:"when provided a 3 digit hex",children:[{type:"it",name:"should reflect the hex value"}]},{type:"describe",name:"when provided a hex with a hash",children:[{type:"it",name:"should strip the hash from the hex value"}]},{type:"describe",name:"when provided a hex with more than 6 characters",children:[{type:"it",name:"should truncate the value to a length of 6"}]}]},{type:"describe",name:"given the '' example is rendered",children:[{type:"it",name:"should not have any axe errors"},{type:"describe",name:"when clicked",children:[{type:"it",name:"should be focused"}]},{type:"describe",name:"when provided a 6 digit hex value",children:[{type:"it",name:"should reflect the hex value"}]},{type:"describe",name:"when provided a 3 digit hex",children:[{type:"it",name:"should reflect the hex value"}]},{type:"describe",name:"when provided a hex with a hash",children:[{type:"it",name:"should strip the hash from the hex value"}]},{type:"describe",name:"when provided a hex with more than 6 characters",children:[{type:"it",name:"should truncate the value to a length of 6"}]}]},{type:"describe",name:"given the `Disabled` example is rendered",children:[{type:"it",name:"should not have any axe errors"},{type:"it",name:"should be disabled"}]}]},{type:"describe",name:"ColorPreview",children:[{type:"describe",name:"given the 'Basic' story is rendered",children:[{type:"it",name:"should not have any axe errors"}]}]},{type:"describe",name:"ColorPicker",children:[{type:"describe",name:"Icon button ColorPicker Popup",children:[{type:"describe",name:"when the SecondaryButton is clicked",children:[{type:"it",name:"should not have any axe errors"},{type:"it",name:"should be open"},{type:"describe",name:"when a swatch is clicked",children:[{type:"it",name:"should have check icon"},{type:"describe",name:"when color reset is clicked",children:[{type:"it",name:"should set the color picker value to the reset color"}]}]},{type:"describe",name:"when a custom color is submitted",children:[{type:"it",name:"should set the selected color to input value"}]}]}]},{type:"describe",name:"Color Input ColorPicker Popup",children:[{type:"describe",name:"when the input is focused",children:[{type:"it",name:"should not have any axe errors"},{type:"it",name:"should be open"},{type:"describe",name:"when a swatch is clicked",children:[{type:"it",name:"should update the color input to the swatch color"},{type:"it",name:"should have check icon"},{type:"describe",name:"when color reset is clicked",children:[{type:"it",name:"should set the color picker value to the reset color"}]}]}]}]},{type:"describe",name:"when the InputInteraction story is loaded",children:[{type:"describe",name:"when input is entered into the color input and user hits enter",children:[{type:"it",name:"should not enter a newline in the textarea"}]}]}]}]},name:"ColorInput"})]})}function z(n={}){const{wrapper:r}={...B(),...n.components};return r?e.jsx(r,{...n,children:e.jsx(E,{...n})}):E(n)}const G={title:"Components/Inputs/Color Picker/Color Input",component:l,tags:["autodocs"],parameters:{docs:{page:z}}},d={render:b},c={render:k},h={render:w},p={render:j},m={render:I},u={render:S},F={render:R},x={render:L},v={render:V},g={render:_};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: CautionExample
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: BasicExample
}`,...c.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: CheckedExample
}`,...h.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: DisabledExample
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: ErrorExample
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: GrowExample
}`,...u.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: LabelPositionExample
}`,...F.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: RefForwardingExample
}`,...x.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: RequiredExample
}`,...v.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: ValidColorChangeExample
}`,...g.parameters?.docs?.source}}};const Ir=["Caution","Basic","Checked","Disabled","Error","Grow","LabelPosition","RefForwarding","Required","ValidColorChange"];export{c as Basic,d as Caution,h as Checked,p as Disabled,m as Error,u as Grow,F as LabelPosition,x as RefForwarding,v as Required,g as ValidColorChange,Ir as __namedExportsOrder,G as default};
