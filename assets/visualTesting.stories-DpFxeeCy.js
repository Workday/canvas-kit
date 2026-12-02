import{j as t}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{c as p}from"./customThemes-BsMaoi9x.js";import"./CanvasProviderDecorator-DZPamiVV.js";import{M as a}from"./MultiSelect-DWQ8QwR1.js";import{S as u}from"./StaticStates-DpifhSKr.js";import{C as s}from"./ComponentStatesTable-COm3Yp-4.js";import{p as n}from"./permutateProps-CtMwpv-x.js";import"./index-B2Oi_uCO.js";import"./CanvasProvider-Da3zV_Yr.js";import"./index-C_4iH04t.js";import"./cs-CmRirKzJ.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./models-CHTjB2ql.js";import"./Combobox-D4n0GXlH.js";import"./components-CdZDzedN.js";import"./useListItemRovingFocus-DTFtZUTX.js";import"./isElementRTL-lizwOp5U.js";import"./useListItemRegister-mlMFkOvO.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./useMount-CAK2BN3_.js";import"./usePopupTarget-BwGcdyBd.js";import"./Menu-C5E9QUcd.js";import"./getTransformFromPlacement-DS0iWUBE.js";import"./useDisclosureModel-ySjWLcPL.js";import"./useTooltip-D2UUM3bu.js";import"./mergeStyles-BOO1P-z2.js";import"./Box-DfYtqndP.js";import"./index-DX07rvw8.js";import"./flex-D-nzZvUQ.js";import"./grid-CW5kPjf-.js";import"./useCloseOnEscape-D77NoTHI.js";import"./Popper-DQd9-Nvo.js";import"./Card-D4xcEvdm.js";import"./Text-BK6muVUV.js";import"./cornerShape-BDBxL3ZJ.js";import"./px2rem-C0KbprIx.js";import"./OverflowTooltip-blwo1ZSX.js";import"./useListItemSelect-B4o-ugz6.js";import"./SystemIcon-Dl9bCvs0.js";import"./Svg-DTv1OR-B.js";import"./types-wqmYQQWa.js";import"./useReturnFocus-Boexljni.js";import"./useFocusRedirect-Dn5ZMZrl.js";import"./check-Ds6vsrAM.js";import"./SecondaryButton-DMWBoVfB.js";import"./BaseButton-u37lw8u6.js";import"./Button-BuF-IhDZ.js";import"./chevron-right-small-Ng-H0z5q.js";import"./TextInput-DmjIFudu.js";import"./types-DXdjelYI.js";import"./Pill-D4aBDzay.js";import"./Avatar-CjvrNlx1.js";import"./plus-CZKxhJ9E.js";import"./x-small-Cfgu7dLY.js";import"./InputGroup-DYETBrTN.js";import"./TertiaryButton-BEutnnan.js";import"./search-DlWaqbP4.js";import"./chevron-up-small-eLBWEyPl.js";import"./chevron-down-small-CZ_fmdFJ.js";import"./useComboboxInputConstrained-D7Qhjd4N.js";const Me={title:"Testing/Inputs/MultiSelect",component:a,parameters:{chromatic:{disable:!1}}},r=()=>t.jsx(u,{children:t.jsx(s,{rowProps:n({value:[{value:"",label:"No Value"},{value:"With Value",label:"With Value"}],searchInput:[{value:!1,label:"No Search"},{value:!0,label:"Search"}],placeholder:[{value:"Placeholder",label:"Placeholder"}],error:[{value:void 0,label:""},{value:"caution",label:"Caution"},{value:"error",label:"Error"}]},e=>!(e.value===""&&!e.placeholder)),columnProps:n({className:[{label:"Default",value:""},{label:"Hover",value:"hover"},{label:"Focus",value:"focus"},{label:"Focus Hover",value:"focus hover"},{label:"Active",value:"active"},{label:"Active Hover",value:"active hover"}],disabled:[{label:"",value:!1},{label:"Disabled",value:!0}]},e=>!(e.disabled&&!["","hover"].includes(e.className))),children:({searchInput:e,...o})=>{const i=e?a.SearchInput:a.Input;return t.jsx(a,{items:["With Value"],initialSelectedIds:o.value?[o.value]:[],children:t.jsx(i,{...o,style:{minWidth:60,width:140},onChange:()=>{}})})}})}),l=()=>t.jsx(r,{});l.parameters={canvasProviderDecorator:{theme:p}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => <StaticStates>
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
