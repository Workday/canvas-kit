import{j as t}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{c as p}from"./customThemes-DpJTvcKT.js";import"./CanvasProviderDecorator-_fVE_FcH.js";import{M as a}from"./MultiSelect-Jp90hNaQ.js";import{S as u}from"./StaticStates-l6AQ9X8m.js";import{C as s}from"./ComponentStatesTable-DthVTJLe.js";import{p as n}from"./permutateProps-CtMwpv-x.js";import"./index-B2Oi_uCO.js";import"./CanvasProvider-TwvCjglQ.js";import"./index-C_4iH04t.js";import"./cs-CmRirKzJ.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./models-CHTjB2ql.js";import"./Combobox-_BHpJiF_.js";import"./components-DZ5B-RQM.js";import"./useListItemRovingFocus-qc_7XBNm.js";import"./isElementRTL-lizwOp5U.js";import"./useListItemRegister-wgIUEvL3.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./useMount-CAK2BN3_.js";import"./usePopupTarget-BKBEt-IJ.js";import"./Menu-DJ43H-yV.js";import"./getTransformFromPlacement-r4A8IfJU.js";import"./useDisclosureModel-ySjWLcPL.js";import"./useTooltip-Bq1azJJs.js";import"./mergeStyles-BKOxgil4.js";import"./Box-Bt8t08J_.js";import"./index-DsKuT9Xg.js";import"./flex-CcVZByyv.js";import"./grid-QP9yYnOO.js";import"./useCloseOnEscape-C2Ov-7F6.js";import"./Popper-cqVSPq-E.js";import"./Card-BfjYbsz0.js";import"./Text-Dyyps-HV.js";import"./cornerShape-DWl11nV-.js";import"./px2rem-C0KbprIx.js";import"./OverflowTooltip-DsXzmYfH.js";import"./useListItemSelect-Ca8_oWE0.js";import"./SystemIcon-CYWB0zk7.js";import"./Svg-DJ6Aq7Tu.js";import"./types-wqmYQQWa.js";import"./useReturnFocus-taKoHiOj.js";import"./useFocusRedirect-DV_65gtZ.js";import"./check-Ds6vsrAM.js";import"./SecondaryButton-CdGwHISd.js";import"./BaseButton--aHSbqy5.js";import"./Button-CimekPqh.js";import"./chevron-right-small-Ng-H0z5q.js";import"./TextInput-DDDP8Oy3.js";import"./types-DXdjelYI.js";import"./Pill-DKdTmRsi.js";import"./Avatar-Bt6mTxSJ.js";import"./plus-CZKxhJ9E.js";import"./x-small-Cfgu7dLY.js";import"./InputGroup-CySt3OhE.js";import"./TertiaryButton-CJsMBou5.js";import"./search-DlWaqbP4.js";import"./chevron-up-small-eLBWEyPl.js";import"./chevron-down-small-CZ_fmdFJ.js";import"./useComboboxInputConstrained-BBYGj5Ig.js";const Me={title:"Testing/Inputs/MultiSelect",component:a,parameters:{chromatic:{disable:!1}}},r=()=>t.jsx(u,{children:t.jsx(s,{rowProps:n({value:[{value:"",label:"No Value"},{value:"With Value",label:"With Value"}],searchInput:[{value:!1,label:"No Search"},{value:!0,label:"Search"}],placeholder:[{value:"Placeholder",label:"Placeholder"}],error:[{value:void 0,label:""},{value:"caution",label:"Caution"},{value:"error",label:"Error"}]},e=>!(e.value===""&&!e.placeholder)),columnProps:n({className:[{label:"Default",value:""},{label:"Hover",value:"hover"},{label:"Focus",value:"focus"},{label:"Focus Hover",value:"focus hover"},{label:"Active",value:"active"},{label:"Active Hover",value:"active hover"}],disabled:[{label:"",value:!1},{label:"Disabled",value:!0}]},e=>!(e.disabled&&!["","hover"].includes(e.className))),children:({searchInput:e,...o})=>{const i=e?a.SearchInput:a.Input;return t.jsx(a,{items:["With Value"],initialSelectedIds:o.value?[o.value]:[],children:t.jsx(i,{...o,style:{minWidth:60,width:140},onChange:()=>{}})})}})}),l=()=>t.jsx(r,{});l.parameters={canvasProviderDecorator:{theme:p}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => <StaticStates>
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
