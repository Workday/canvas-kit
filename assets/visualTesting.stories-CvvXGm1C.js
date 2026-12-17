import{j as r}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{c as i}from"./customThemes-DVWszF8o.js";import{T as p}from"./TestCellContainer-XV7M9WNb.js";import{C as s}from"./ColorInput-fm4JYomL.js";import{S as m}from"./StaticStates-BWkD3mMq.js";import{C as c}from"./ComponentStatesTable-BpSk-Myc.js";import{p as t}from"./permutateProps-CtMwpv-x.js";import{F as n}from"./FormField-D73y_2wK.js";import"./palette-Cq_qhp9M.js";import"./CanvasProvider-i7ssEfjV.js";import"./index-BOUtKXIx.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./check-small-YIrSwh7-.js";import"./SystemIcon-CeSkm7XN.js";import"./Svg-C4oDspiZ.js";import"./px2rem-C0KbprIx.js";import"./components-DVWFiYX9.js";import"./index-J-LHz1mZ.js";import"./cornerShape-CzQELUvv.js";import"./TextInput-He-IDpyR.js";import"./types-DXdjelYI.js";import"./mergeStyles-5gv1PMUZ.js";import"./Box-B_4akQ8l.js";import"./useConstant-B_SD0x5s.js";import"./flex-CpiPB0UP.js";import"./grid-BuW9frld.js";import"./TypeLevelComponents-C_IBWpdz.js";import"./Text-BexWHLUP.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";const Q={title:"Testing/Inputs/Color Picker/Color Input",component:s,parameters:{chromatic:{disable:!1}}},a=({darkMode:u})=>r.jsx(m,{children:r.jsx(c,{rowProps:t({value:[{value:"#005cb9",label:"Hex Value"},{value:"",label:"No Value"}],placeholder:[{value:void 0,label:""},{value:"000",label:"Placeholder"}],showCheck:[{value:void 0,label:""},{value:!0,label:"Checked"}],error:[{value:void 0,label:""},{value:"caution",label:"Caution"},{value:"error",label:"Error"}]},e=>e.value!==""&&e.placeholder?!1:!(e.value===""&&e.showCheck)),columnProps:t({className:[{label:"Default",value:""},{label:"Hover",value:"hover"},{label:"Focus",value:"focus"},{label:"Focus Hover",value:"focus hover"},{label:"Active",value:"active"},{label:"Active Hover",value:"active hover"}],disabled:[{label:"",value:!1},{label:"Disabled",value:!0}]},e=>!(e.disabled&&!["","hover"].includes(e.className))),children:e=>r.jsx(p,{darkMode:u,children:r.jsx(n,{error:e.error,children:r.jsx(n.Input,{as:s,...e})})})})}),l=()=>r.jsx(a,{darkMode:!0}),o=()=>r.jsx(a,{});o.parameters={canvasProviderDecorator:{theme:i}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`({
  darkMode
}: {
  darkMode?: boolean;
}) => <StaticStates>
    <ComponentStatesTable rowProps={permutateProps({
    value: [{
      value: '#005cb9',
      label: 'Hex Value'
    }, {
      value: '',
      label: 'No Value'
    }],
    placeholder: [{
      value: undefined,
      label: ''
    }, {
      value: '000',
      label: 'Placeholder'
    }],
    showCheck: [{
      value: undefined,
      label: ''
    }, {
      value: true,
      label: 'Checked'
    }],
    error: [{
      value: undefined,
      label: ''
    }, {
      value: 'caution',
      label: 'Caution'
    }, {
      value: 'error',
      label: 'Error'
    }]
  }, props => {
    if (props.value !== '' && props.placeholder) {
      return false;
    } else if (props.value === '' && props.showCheck) {
      return false;
    } else {
      return true;
    }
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
    if (props.disabled && !['', 'hover'].includes(props.className)) {
      return false;
    }
    return true;
  })}>
      {props => <TestCellContainer darkMode={darkMode}>
          <FormField error={props.error}>
            <FormField.Input as={ColorInput} {...props} />
          </FormField>
        </TestCellContainer>}
    </ComponentStatesTable>
  </StaticStates>`,...a.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"() => <ColorInputStates darkMode />",...l.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"() => <ColorInputStates />",...o.parameters?.docs?.source}}};const U=["ColorInputStates","ColorInputStatesInDarkMode","ColorInputThemedStates"];export{a as ColorInputStates,l as ColorInputStatesInDarkMode,o as ColorInputThemedStates,U as __namedExportsOrder,Q as default};
