import{j as r}from"./jsx-runtime-Bu6AqWCO.js";import{e as l}from"./index-IfJi-UCQ.js";import{a as m}from"./arrow-right-small-BM2P7hno.js";import{C as d}from"./CanvasProvider-CXbU-Oqy.js";import{C as e}from"./Card-B-bV7bUc.js";import{c as a}from"./cs-CmRirKzJ.js";import{F as t}from"./FormField-BvyhX4Qh.js";import{T as c}from"./TextInput-C9XQCdii.js";import{P as p}from"./PrimaryButton-CMGMBAEo.js";import{p as u}from"./px2rem-C0KbprIx.js";const v=a({paddingInlineStart:u(64)}),y=a({":dir(rtl)":{svg:{transform:"rotate(180deg)"}}}),f=()=>{const[o,n]=l.useState(""),i=s=>{n(s.target.value)};return r.jsxs(e,{children:[r.jsx(e.Heading,{children:"RTL Support"}),r.jsxs(e.Body,{cs:v,children:[r.jsxs(t,{children:[r.jsx(t.Label,{children:"Email"}),r.jsx(t.Field,{children:r.jsx(t.Input,{as:c,onChange:i,value:o})})]}),r.jsx(p,{cs:y,iconPosition:"end",icon:m,children:"RTL"})]})]})},F=()=>r.jsx(d,{dir:"rtl",children:r.jsx(f,{})});F.__RAW__=`import React from 'react';

import {PrimaryButton} from '@workday/canvas-kit-react/button';
import {Card} from '@workday/canvas-kit-react/card';
import {CanvasProvider} from '@workday/canvas-kit-react/common';
import {FormField} from '@workday/canvas-kit-react/form-field';
import {TextInput} from '@workday/canvas-kit-react/text-input';
import {createStyles, px2rem} from '@workday/canvas-kit-styling';
import {arrowRightSmallIcon} from '@workday/canvas-system-icons-web';

const rtlStyles = createStyles({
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
`;export{F as R};
