import{j as t}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{c as p}from"./customThemes-CUs6p7cI.js";import"./CanvasProviderDecorator-Q8DKDHEX.js";import{M as a}from"./MultiSelect-9sKAYnYx.js";import{S as u}from"./StaticStates-CaLxiQFW.js";import{C as s}from"./ComponentStatesTable-Ct5ZpAuw.js";import{p as n}from"./permutateProps-CtMwpv-x.js";import"./index-B2Oi_uCO.js";import"./CanvasProvider-BYAVFFqJ.js";import"./index-C_4iH04t.js";import"./cs-CmRirKzJ.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./models-CHTjB2ql.js";import"./Combobox-rACzxM10.js";import"./components-xzW66ayu.js";import"./useListItemRovingFocus-DGNmDVe-.js";import"./isElementRTL-lizwOp5U.js";import"./useListItemRegister-LXTztxlG.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./useMount-CAK2BN3_.js";import"./usePopupTarget-Df760Mz4.js";import"./Menu-DdEJ_lmw.js";import"./getTransformFromPlacement-BNc5nbu5.js";import"./useDisclosureModel-ySjWLcPL.js";import"./useTooltip-BkHbufH-.js";import"./mergeStyles-Cx3GsdRm.js";import"./Box-DIjdHiZ7.js";import"./index-BV8liZ9O.js";import"./flex-DFCJmqOu.js";import"./grid-CEwMFgSt.js";import"./useCloseOnEscape-CF0jk98I.js";import"./Popper-B38gGUr_.js";import"./Card-C5Y9YZTq.js";import"./Text-D0aCAsQx.js";import"./cornerShape-oSy4zcxv.js";import"./px2rem-C0KbprIx.js";import"./OverflowTooltip-BoHWBmm1.js";import"./useListItemSelect-DaDBSERL.js";import"./SystemIcon-DSQH0ej_.js";import"./Svg-alHQz3EP.js";import"./types-wqmYQQWa.js";import"./useReturnFocus-BRCKvNS-.js";import"./useFocusRedirect-Dv3fF0Hx.js";import"./check-Ds6vsrAM.js";import"./SecondaryButton-BpZ6Z6lm.js";import"./BaseButton-BVJWY10M.js";import"./Button-DpLefMLE.js";import"./chevron-right-small-Ng-H0z5q.js";import"./TextInput-BMtSOC5i.js";import"./types-DXdjelYI.js";import"./Pill-CbNXDnrP.js";import"./Avatar-rveUL5cc.js";import"./plus-CZKxhJ9E.js";import"./x-small-Cfgu7dLY.js";import"./InputGroup-CEgDDtA0.js";import"./TertiaryButton-CHVQ3tZe.js";import"./search-DlWaqbP4.js";import"./chevron-up-small-eLBWEyPl.js";import"./chevron-down-small-CZ_fmdFJ.js";import"./useComboboxInputConstrained-DYDF03Sc.js";const Me={title:"Testing/Inputs/MultiSelect",component:a,parameters:{chromatic:{disable:!1}}},r=()=>t.jsx(u,{children:t.jsx(s,{rowProps:n({value:[{value:"",label:"No Value"},{value:"With Value",label:"With Value"}],searchInput:[{value:!1,label:"No Search"},{value:!0,label:"Search"}],placeholder:[{value:"Placeholder",label:"Placeholder"}],error:[{value:void 0,label:""},{value:"caution",label:"Caution"},{value:"error",label:"Error"}]},e=>!(e.value===""&&!e.placeholder)),columnProps:n({className:[{label:"Default",value:""},{label:"Hover",value:"hover"},{label:"Focus",value:"focus"},{label:"Focus Hover",value:"focus hover"},{label:"Active",value:"active"},{label:"Active Hover",value:"active hover"}],disabled:[{label:"",value:!1},{label:"Disabled",value:!0}]},e=>!(e.disabled&&!["","hover"].includes(e.className))),children:({searchInput:e,...o})=>{const i=e?a.SearchInput:a.Input;return t.jsx(a,{items:["With Value"],initialSelectedIds:o.value?[o.value]:[],children:t.jsx(i,{...o,style:{minWidth:60,width:140},onChange:()=>{}})})}})}),l=()=>t.jsx(r,{});l.parameters={canvasProviderDecorator:{theme:p}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => <StaticStates>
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
