import{j as t}from"./jsx-runtime-Bu6AqWCO.js";import{e as l}from"./index-IfJi-UCQ.js";import{a as m}from"./arrow-right-small-BM2P7hno.js";import{C as d}from"./CanvasProvider-D13aAXd2.js";import{C as e}from"./Card-D_mI1cNw.js";import{c as a}from"./cs-CmRirKzJ.js";import{F as r}from"./FormField-Dthzkhtb.js";import{T as c}from"./TextInput-CQ_bVEoo.js";import{P as p}from"./PrimaryButton-Cm1iit55.js";import{p as u}from"./px2rem-C0KbprIx.js";import{g as y}from"./index-C_4iH04t.js";const f=a({display:"flex",flexDirection:"column",alignItems:"flex-start",gap:y.lg,paddingInlineStart:u(64)}),g=a({":dir(rtl)":{svg:{transform:"rotate(180deg)"}}}),v=()=>{const[o,n]=l.useState(""),s=i=>{n(i.target.value)};return t.jsxs(e,{children:[t.jsx(e.Heading,{children:"RTL Support"}),t.jsxs(e.Body,{cs:f,children:[t.jsxs(r,{children:[t.jsx(r.Label,{children:"Email"}),t.jsx(r.Field,{children:t.jsx(r.Input,{as:c,onChange:s,value:o})})]}),t.jsx(p,{cs:g,iconPosition:"end",icon:m,children:"RTL"})]})]})},x=()=>t.jsx(d,{dir:"rtl",children:t.jsx(v,{})});x.__RAW__=`import React from 'react';

import {PrimaryButton} from '@workday/canvas-kit-react/button';
import {Card} from '@workday/canvas-kit-react/card';
import {CanvasProvider} from '@workday/canvas-kit-react/common';
import {FormField} from '@workday/canvas-kit-react/form-field';
import {TextInput} from '@workday/canvas-kit-react/text-input';
import {createStyles, px2rem} from '@workday/canvas-kit-styling';
import {arrowRightSmallIcon} from '@workday/canvas-system-icons-web';
import {system} from '@workday/canvas-tokens-web';

const rtlStyles = createStyles({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: system.gap.lg,
  paddingInlineStart: px2rem(64),
});

const rtlButtonStyles = createStyles({
  ':dir(rtl)': {
    svg: {
      transform: 'rotate(180deg)',
    },
  },
});

const App = () => {
  const [value, setValue] = React.useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };
  return (
    <Card>
      <Card.Heading>RTL Support</Card.Heading>
      <Card.Body cs={rtlStyles}>
        <FormField>
          <FormField.Label>Email</FormField.Label>
          <FormField.Field>
            <FormField.Input as={TextInput} onChange={handleChange} value={value} />
          </FormField.Field>
        </FormField>
        <PrimaryButton cs={rtlButtonStyles} iconPosition="end" icon={arrowRightSmallIcon}>
          RTL
        </PrimaryButton>
      </Card.Body>
    </Card>
  );
};

export const RTL = () => {
  return (
    <CanvasProvider dir="rtl">
      <App />
    </CanvasProvider>
  );
};
`;export{x as R};
