import{j as r}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{c as i}from"./customThemes-BUyIKQ-L.js";import{T as p}from"./TestCellContainer-Dd27Fs02.js";import{C as s}from"./ColorInput-c_k6gvSB.js";import{S as m}from"./StaticStates-AcfFnmoQ.js";import{C as c}from"./ComponentStatesTable-B9RO-Q5l.js";import{p as t}from"./permutateProps-CtMwpv-x.js";import{F as n}from"./FormField-BRWdGMm6.js";import"./palette-C5_1-fXM.js";import"./CanvasProvider-Bm5TVIq9.js";import"./index-BOUtKXIx.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./check-small-CBwIpb4a.js";import"./SystemIcon-ByCc98-g.js";import"./Svg-CJfJ6HfB.js";import"./px2rem-C0KbprIx.js";import"./components-B3vWszzV.js";import"./index-CjRKx2l9.js";import"./cornerShape-bQjISLlb.js";import"./TextInput-ekF0EM3L.js";import"./types-DXdjelYI.js";import"./mergeStyles-CM7jwvOo.js";import"./Box-DcJw1WMC.js";import"./useConstant-B_SD0x5s.js";import"./flex-BRSVrjeE.js";import"./grid-D0QC8MFa.js";import"./TypeLevelComponents-BVyF9T-V.js";import"./Text-CndreLNL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";const Q={title:"Testing/Inputs/Color Picker/Color Input",component:s,parameters:{chromatic:{disable:!1}}},a=({darkMode:u})=>r.jsx(m,{children:r.jsx(c,{rowProps:t({value:[{value:"#005cb9",label:"Hex Value"},{value:"",label:"No Value"}],placeholder:[{value:void 0,label:""},{value:"000",label:"Placeholder"}],showCheck:[{value:void 0,label:""},{value:!0,label:"Checked"}],error:[{value:void 0,label:""},{value:"caution",label:"Caution"},{value:"error",label:"Error"}]},e=>e.value!==""&&e.placeholder?!1:!(e.value===""&&e.showCheck)),columnProps:t({className:[{label:"Default",value:""},{label:"Hover",value:"hover"},{label:"Focus",value:"focus"},{label:"Focus Hover",value:"focus hover"},{label:"Active",value:"active"},{label:"Active Hover",value:"active hover"}],disabled:[{label:"",value:!1},{label:"Disabled",value:!0}]},e=>!(e.disabled&&!["","hover"].includes(e.className))),children:e=>r.jsx(p,{darkMode:u,children:r.jsx(n,{error:e.error,children:r.jsx(n.Input,{as:s,...e})})})})}),l=()=>r.jsx(a,{darkMode:!0}),o=()=>r.jsx(a,{});o.parameters={canvasProviderDecorator:{theme:i}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`({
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
