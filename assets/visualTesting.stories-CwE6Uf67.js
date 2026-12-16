import{j as t}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{c as p}from"./customThemes-CvZuemGw.js";import"./CanvasProviderDecorator-C8uZ1_C0.js";import{M as a}from"./MultiSelect-CLMPJp-A.js";import{S as u}from"./StaticStates-B0O7mAXF.js";import{C as s}from"./ComponentStatesTable-DbGbY64j.js";import{p as n}from"./permutateProps-CtMwpv-x.js";import"./index-B2Oi_uCO.js";import"./CanvasProvider-BMIH-yTg.js";import"./index-C_4iH04t.js";import"./cs-CmRirKzJ.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./models-CHTjB2ql.js";import"./Combobox-DXujnl_J.js";import"./components-DUOzFe0v.js";import"./useListItemRovingFocus-I8uptQTG.js";import"./isElementRTL-lizwOp5U.js";import"./useListItemRegister-BNjl8V5I.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./useMount-CAK2BN3_.js";import"./usePopupTarget-DLirepRn.js";import"./Menu-BLWvfPH_.js";import"./getTransformFromPlacement-CijIhTMM.js";import"./useDisclosureModel-ySjWLcPL.js";import"./useTooltip-BihkAke5.js";import"./mergeStyles-DxszKRfU.js";import"./Box-YlURQFCi.js";import"./index-DsKuT9Xg.js";import"./flex-CgZ4S_gB.js";import"./grid-BsKuiMAL.js";import"./useCloseOnEscape-DY2FVsX7.js";import"./Popper-BhyQZAOI.js";import"./Card-DMsEWmlu.js";import"./Text-BVgtZ-1L.js";import"./cornerShape-CYZaReRQ.js";import"./px2rem-C0KbprIx.js";import"./OverflowTooltip-Db4lsUvA.js";import"./useListItemSelect-Ybyq-VUb.js";import"./SystemIcon-DIgsue4L.js";import"./Svg-B2KIsxFe.js";import"./types-wqmYQQWa.js";import"./useReturnFocus-Ce8rt86T.js";import"./useFocusRedirect-BfPvQxio.js";import"./check-Ds6vsrAM.js";import"./SecondaryButton-Dx9NCoZP.js";import"./BaseButton-CFpvHWYD.js";import"./Button-DqD2DFrz.js";import"./chevron-right-small-Ng-H0z5q.js";import"./TextInput-KcEoSnZb.js";import"./types-DXdjelYI.js";import"./Pill-DZ2U5rwF.js";import"./Avatar-DPGKLyOU.js";import"./plus-CZKxhJ9E.js";import"./x-small-Cfgu7dLY.js";import"./InputGroup-DEIOOT9S.js";import"./TertiaryButton-DBZPEKHW.js";import"./search-DlWaqbP4.js";import"./chevron-up-small-eLBWEyPl.js";import"./chevron-down-small-CZ_fmdFJ.js";import"./useComboboxInputConstrained-ecGqmaLs.js";const Me={title:"Testing/Inputs/MultiSelect",component:a,parameters:{chromatic:{disable:!1}}},r=()=>t.jsx(u,{children:t.jsx(s,{rowProps:n({value:[{value:"",label:"No Value"},{value:"With Value",label:"With Value"}],searchInput:[{value:!1,label:"No Search"},{value:!0,label:"Search"}],placeholder:[{value:"Placeholder",label:"Placeholder"}],error:[{value:void 0,label:""},{value:"caution",label:"Caution"},{value:"error",label:"Error"}]},e=>!(e.value===""&&!e.placeholder)),columnProps:n({className:[{label:"Default",value:""},{label:"Hover",value:"hover"},{label:"Focus",value:"focus"},{label:"Focus Hover",value:"focus hover"},{label:"Active",value:"active"},{label:"Active Hover",value:"active hover"}],disabled:[{label:"",value:!1},{label:"Disabled",value:!0}]},e=>!(e.disabled&&!["","hover"].includes(e.className))),children:({searchInput:e,...o})=>{const i=e?a.SearchInput:a.Input;return t.jsx(a,{items:["With Value"],initialSelectedIds:o.value?[o.value]:[],children:t.jsx(i,{...o,style:{minWidth:60,width:140},onChange:()=>{}})})}})}),l=()=>t.jsx(r,{});l.parameters={canvasProviderDecorator:{theme:p}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => <StaticStates>
    <ComponentStatesTable rowProps={permutateProps({
    value: [{
      value: '',
      label: 'No Value'
    }, {
      value: 'With Value',
      label: 'With Value'
    }],
    searchInput: [{
      value: false,
      label: 'No Search'
    }, {
      value: true,
      label: 'Search'
    }],
    placeholder: [{
      value: 'Placeholder',
      label: 'Placeholder'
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
    if (props.value === '' && !props.placeholder) {
      return false;
    }
    return true;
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
      {({
      searchInput,
      ...props
    }) => {
      const InputComponent = searchInput ? MultiSelect.SearchInput : MultiSelect.Input;
      return <MultiSelect items={['With Value']} initialSelectedIds={props.value ? [props.value] : []}>
            <InputComponent {...props} style={{
          minWidth: 60,
          width: 140
        }} onChange={() => {}} // eslint-disable-line no-empty-function
        />
          </MultiSelect>;
    }}
    </ComponentStatesTable>
  </StaticStates>`,...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"() => <MultiSelectStates />",...l.parameters?.docs?.source}}};const Pe=["MultiSelectStates","MultiSelectThemedStates"];export{r as MultiSelectStates,l as MultiSelectThemedStates,Pe as __namedExportsOrder,Me as default};
