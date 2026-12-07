import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{K as a}from"./KBD-B0QIdcvT.js";import{S as o}from"./StaticStates-Dvl-dhT9.js";import{C as m}from"./ComponentStatesTable-BMkiW2S1.js";import{p as r}from"./permutateProps-CtMwpv-x.js";import"./index-IfJi-UCQ.js";import"./models-CHTjB2ql.js";import"./useListItemRegister-VTg2LdRi.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./useMount-CAK2BN3_.js";import"./components-BR4N-qfR.js";import"./cs-CmRirKzJ.js";import"./cornerShape-DHNkCc8i.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./CanvasProvider-CH6XHlG3.js";import"./index-C_4iH04t.js";import"./index-B2Oi_uCO.js";const I={title:"Testing/Labs/KBD",component:a,parameters:{chromatic:{disable:!1}}},t=()=>e.jsx(o,{children:e.jsx(m,{rowProps:r({variant:[{value:"default",label:"Default"},{value:"plain",label:"Plain"}]}),columnProps:r({size:[{value:"small",label:"Small"},{value:"medium",label:"Medium"},{value:"large",label:"Large"}]}),children:l=>e.jsx("div",{children:e.jsxs(a,{...l,children:[e.jsx(a.Item,{children:"⌘"}),e.jsx(a.Item,{children:"C"})]})})})});t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`() => <StaticStates>
    <ComponentStatesTable rowProps={permutateProps({
    variant: [{
      value: 'default',
      label: 'Default'
    }, {
      value: 'plain',
      label: 'Plain'
    }]
  })} columnProps={permutateProps({
    size: [{
      value: 'small',
      label: 'Small'
    }, {
      value: 'medium',
      label: 'Medium'
    }, {
      value: 'large',
      label: 'Large'
    }]
  })}>
      {props => <div>
          <KBD {...props}>
            <KBD.Item>⌘</KBD.Item>
            <KBD.Item>C</KBD.Item>
          </KBD>
        </div>}
    </ComponentStatesTable>
  </StaticStates>`,...t.parameters?.docs?.source}}};const T=["KBDStates"];export{t as KBDStates,T as __namedExportsOrder,I as default};
