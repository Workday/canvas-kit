import{j as t}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{c as p}from"./customThemes-Cvzd0qgw.js";import"./CanvasProviderDecorator-CTpqkjKH.js";import{M as a}from"./MultiSelect-piNjuAYl.js";import{S as u}from"./StaticStates-Dvl-dhT9.js";import{C as s}from"./ComponentStatesTable-BMkiW2S1.js";import{p as n}from"./permutateProps-CtMwpv-x.js";import"./index-B2Oi_uCO.js";import"./CanvasProvider-CH6XHlG3.js";import"./index-C_4iH04t.js";import"./cs-CmRirKzJ.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./models-CHTjB2ql.js";import"./Combobox-CxbQQuL5.js";import"./components-BR4N-qfR.js";import"./useListItemRovingFocus-cymOMtWK.js";import"./isElementRTL-lizwOp5U.js";import"./useListItemRegister-VTg2LdRi.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./useMount-CAK2BN3_.js";import"./usePopupTarget-jFe3_USZ.js";import"./Menu-BPTv59MJ.js";import"./getTransformFromPlacement-Bv7lLRof.js";import"./useDisclosureModel-ySjWLcPL.js";import"./useTooltip-BlSx-DzU.js";import"./mergeStyles-Dh8lvIOW.js";import"./Box-Cz5ONYpM.js";import"./index-DX07rvw8.js";import"./flex-Dd8h2nKU.js";import"./grid-DW08JWZp.js";import"./useCloseOnEscape-DTo0wg-2.js";import"./Popper-D7LRaekc.js";import"./Card-ByfCQxBS.js";import"./Text-x3w3-OGa.js";import"./cornerShape-DHNkCc8i.js";import"./px2rem-C0KbprIx.js";import"./OverflowTooltip-D5feMWoL.js";import"./useListItemSelect-B6tAUMp0.js";import"./SystemIcon-B4g5hjQB.js";import"./Svg-B20tYDP9.js";import"./types-wqmYQQWa.js";import"./useReturnFocus-CLW3QuxK.js";import"./useFocusRedirect-CAmauhXN.js";import"./check-Ds6vsrAM.js";import"./SecondaryButton-DUk_6Ezc.js";import"./BaseButton-D8l_paKT.js";import"./Button-6lTF9p6Z.js";import"./chevron-right-small-Ng-H0z5q.js";import"./TextInput-ChynAcOi.js";import"./types-DXdjelYI.js";import"./Pill-C8x-wS_J.js";import"./Avatar-C9bV3T0Y.js";import"./plus-CZKxhJ9E.js";import"./x-small-Cfgu7dLY.js";import"./InputGroup-Dm_0cu7o.js";import"./TertiaryButton-Doo-NFx5.js";import"./search-DlWaqbP4.js";import"./chevron-up-small-eLBWEyPl.js";import"./chevron-down-small-CZ_fmdFJ.js";import"./useComboboxInputConstrained-QJ_wwf8u.js";const Me={title:"Testing/Inputs/MultiSelect",component:a,parameters:{chromatic:{disable:!1}}},r=()=>t.jsx(u,{children:t.jsx(s,{rowProps:n({value:[{value:"",label:"No Value"},{value:"With Value",label:"With Value"}],searchInput:[{value:!1,label:"No Search"},{value:!0,label:"Search"}],placeholder:[{value:"Placeholder",label:"Placeholder"}],error:[{value:void 0,label:""},{value:"caution",label:"Caution"},{value:"error",label:"Error"}]},e=>!(e.value===""&&!e.placeholder)),columnProps:n({className:[{label:"Default",value:""},{label:"Hover",value:"hover"},{label:"Focus",value:"focus"},{label:"Focus Hover",value:"focus hover"},{label:"Active",value:"active"},{label:"Active Hover",value:"active hover"}],disabled:[{label:"",value:!1},{label:"Disabled",value:!0}]},e=>!(e.disabled&&!["","hover"].includes(e.className))),children:({searchInput:e,...o})=>{const i=e?a.SearchInput:a.Input;return t.jsx(a,{items:["With Value"],initialSelectedIds:o.value?[o.value]:[],children:t.jsx(i,{...o,style:{minWidth:60,width:140},onChange:()=>{}})})}})}),l=()=>t.jsx(r,{});l.parameters={canvasProviderDecorator:{theme:p}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => <StaticStates>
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
