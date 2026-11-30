import{j as t}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{c as p}from"./customThemes--8A5VNjb.js";import"./CanvasProviderDecorator-BBLXUoR0.js";import{M as a}from"./MultiSelect-CU1WdCoy.js";import{S as u}from"./StaticStates-C5qh7aKv.js";import{C as s}from"./ComponentStatesTable-SwveOz4C.js";import{p as n}from"./permutateProps-CtMwpv-x.js";import"./index-CFEs8r9D.js";import"./CanvasProvider-CqQlJob0.js";import"./index-C_4iH04t.js";import"./cs-CmRirKzJ.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./models-CHTjB2ql.js";import"./Combobox-X6DpMqT8.js";import"./components-roLeEhzQ.js";import"./useListItemRovingFocus-B6bgcZhU.js";import"./isElementRTL-lizwOp5U.js";import"./useListItemRegister-BsE-qrxE.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./useMount-CAK2BN3_.js";import"./usePopupTarget-P-t8iHfN.js";import"./Menu-Bi23UHOe.js";import"./getTransformFromPlacement-B4e7rnS-.js";import"./useDisclosureModel-ySjWLcPL.js";import"./useTooltip-BEwk62sb.js";import"./mergeStyles-AXWcZdDS.js";import"./Box-DLwyTHXW.js";import"./index-DsKuT9Xg.js";import"./flex-BCIjrNZ3.js";import"./grid-Do21ifhU.js";import"./useCloseOnEscape-Ct1CzS2A.js";import"./Popper-BAHItxS7.js";import"./Card-DBXY-fbo.js";import"./Text-DQpv6l84.js";import"./cornerShape-Ds2arPwn.js";import"./px2rem-C0KbprIx.js";import"./OverflowTooltip-ZJbRAoGk.js";import"./useListItemSelect-Co1gY90a.js";import"./SystemIcon-B0WLqnWi.js";import"./Svg-BMmR00zd.js";import"./types-wqmYQQWa.js";import"./useReturnFocus-C6A3uWwz.js";import"./useFocusRedirect-D4WGjhRN.js";import"./check-Ds6vsrAM.js";import"./SecondaryButton-DxuJm8gh.js";import"./BaseButton-DSck8dwm.js";import"./Button-CRzP2b_J.js";import"./chevron-right-small-Ng-H0z5q.js";import"./TextInput-4fv2CIJe.js";import"./types-DXdjelYI.js";import"./Pill-EbD0M3cZ.js";import"./Avatar-IGpkcb3D.js";import"./plus-CZKxhJ9E.js";import"./x-small-Cfgu7dLY.js";import"./InputGroup-Dm7s_iT7.js";import"./TertiaryButton-Bio335_C.js";import"./search-DlWaqbP4.js";import"./chevron-up-small-eLBWEyPl.js";import"./chevron-down-small-CZ_fmdFJ.js";import"./useComboboxInputConstrained-DHCCDK8p.js";const Me={title:"Testing/Inputs/MultiSelect",component:a,parameters:{chromatic:{disable:!1}}},r=()=>t.jsx(u,{children:t.jsx(s,{rowProps:n({value:[{value:"",label:"No Value"},{value:"With Value",label:"With Value"}],searchInput:[{value:!1,label:"No Search"},{value:!0,label:"Search"}],placeholder:[{value:"Placeholder",label:"Placeholder"}],error:[{value:void 0,label:""},{value:"caution",label:"Caution"},{value:"error",label:"Error"}]},e=>!(e.value===""&&!e.placeholder)),columnProps:n({className:[{label:"Default",value:""},{label:"Hover",value:"hover"},{label:"Focus",value:"focus"},{label:"Focus Hover",value:"focus hover"},{label:"Active",value:"active"},{label:"Active Hover",value:"active hover"}],disabled:[{label:"",value:!1},{label:"Disabled",value:!0}]},e=>!(e.disabled&&!["","hover"].includes(e.className))),children:({searchInput:e,...o})=>{const i=e?a.SearchInput:a.Input;return t.jsx(a,{items:["With Value"],initialSelectedIds:o.value?[o.value]:[],children:t.jsx(i,{...o,style:{minWidth:60,width:140},onChange:()=>{}})})}})}),l=()=>t.jsx(r,{});l.parameters={canvasProviderDecorator:{theme:p}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => <StaticStates>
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
