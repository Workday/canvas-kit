import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{c as v}from"./customThemes-BUyIKQ-L.js";import{T as n}from"./TestCellContainer-Dd27Fs02.js";import{S as t}from"./Switch-CFDkp0Fr.js";import{S as p}from"./StaticStates-AcfFnmoQ.js";import{C as d}from"./ComponentStatesTable-B9RO-Q5l.js";import{p as u}from"./permutateProps-CtMwpv-x.js";import{C as h}from"./CanvasProvider-Bm5TVIq9.js";import"./palette-C5_1-fXM.js";import"./cs-Dd8HC6uL.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./index-BOUtKXIx.js";import"./components-B3vWszzV.js";import"./check-small-CBwIpb4a.js";import"./SystemIcon-ByCc98-g.js";import"./Svg-CJfJ6HfB.js";import"./px2rem-C0KbprIx.js";import"./x-small-C6OxDCpA.js";import"./types-DXdjelYI.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";const O={title:"Testing/Preview/Switch",component:t,parameters:{chromatic:{disable:!1}}},m=({darkMode:r})=>e.jsx(p,{children:e.jsx(d,{rowProps:u({checked:[{value:!0,label:"Checked"},{value:!1,label:"Unchecked"}],error:[{value:void 0,label:""},{value:t.ErrorType.Caution,label:"Caution"},{value:t.ErrorType.Error,label:"Error"}]},a=>!(a.indeterminate&&!a.checked)),columnProps:u({className:[{label:"Default",value:""},{label:"Hover",value:"hover"},{label:"Focus",value:"focus"},{label:"Focus Hover",value:"focus hover"},{label:"Active",value:"active"},{label:"Active Hover",value:"active hover"}],disabled:[{label:"",value:!1},{label:"Disabled",value:!0}]},a=>!(a.disabled&&!["","hover"].includes(a.className))),children:a=>e.jsx(n,{darkMode:r,children:e.jsx(t,{...a,onChange:()=>{}})})})}),c=()=>e.jsx(m,{}),o=()=>e.jsx(m,{});o.parameters={canvasProviderDecorator:{theme:v}};const i=()=>e.jsx(m,{darkMode:!0}),l=()=>e.jsx(p,{children:e.jsx(d,{rowProps:u({checked:[{value:!0,label:"Checked"},{value:!1,label:"Unchecked"}],error:[{value:void 0,label:""},{value:t.ErrorType.Caution,label:"Caution"},{value:t.ErrorType.Error,label:"Error"}]},r=>!(r.indeterminate&&!r.checked)),columnProps:u({className:[{label:"Default",value:""},{label:"Hover",value:"hover"},{label:"Focus",value:"focus"},{label:"Focus Hover",value:"focus hover"},{label:"Active",value:"active"},{label:"Active Hover",value:"active hover"}],disabled:[{label:"",value:!1},{label:"Disabled",value:!0}]},r=>!(r.disabled&&!["","hover"].includes(r.className))),children:r=>e.jsx(n,{children:e.jsx(h,{dir:"rtl",children:e.jsx(t,{...r,onChange:()=>{}})})})})}),s=()=>e.jsx(l,{});s.parameters={canvasProviderDecorator:{theme:v}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"() => <SwitchStatesTest />",...c.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"() => <SwitchStatesTest />",...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"() => <SwitchStatesTest darkMode />",...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => <StaticStates>
    <ComponentStatesTable rowProps={permutateProps({
    checked: [{
      value: true,
      label: 'Checked'
    }, {
      value: false,
      label: 'Unchecked'
    }],
    error: [{
      value: undefined,
      label: ''
    }, {
      value: Switch.ErrorType.Caution,
      label: 'Caution'
    }, {
      value: Switch.ErrorType.Error,
      label: 'Error'
    }]
  }, props => {
    return !(props.indeterminate && !props.checked);
  })} columnProps={permutateProps({
    className: [{
      label: 'Default',
      value: ''
    }, {
      label: 'Hover',
      value: 'hover'
    }, {
      label: 'Focus',
      value: 'focus'
    }, {
      label: 'Focus Hover',
      value: 'focus hover'
    }, {
      label: 'Active',
      value: 'active'
    }, {
      label: 'Active Hover',
      value: 'active hover'
    }],
    disabled: [{
      label: '',
      value: false
    }, {
      label: 'Disabled',
      value: true
    }]
  }, props => {
    return !(props.disabled && !['', 'hover'].includes(props.className));
  })}>
      {props => <TestCellContainer>
          <CanvasProvider dir="rtl">
            <Switch {...props} onChange={() => {}} // eslint-disable-line no-empty-function
        />
          </CanvasProvider>
        </TestCellContainer>}
    </ComponentStatesTable>
  </StaticStates>`,...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"() => <SwitchStatesRTL />",...s.parameters?.docs?.source}}};const q=["SwitchStates","SwitchThemedStates","SwitchStatesInDarkMode","SwitchStatesRTL","SwitchThemedStatesRTL"];export{c as SwitchStates,i as SwitchStatesInDarkMode,l as SwitchStatesRTL,o as SwitchThemedStates,s as SwitchThemedStatesRTL,q as __namedExportsOrder,O as default};
