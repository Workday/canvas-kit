import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{T as i}from"./TestCellContainer-XV7M9WNb.js";import{S as o}from"./SidePanel-H8ZU8kie.js";import{S as l}from"./StaticStates-BWkD3mMq.js";import{C as n}from"./ComponentStatesTable-BpSk-Myc.js";import{p as d}from"./permutateProps-CtMwpv-x.js";import"./CanvasProvider-i7ssEfjV.js";import"./index-BOUtKXIx.js";import"./palette-Cq_qhp9M.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./extend-BH3gBPIl.js";import"./SystemIcon-CeSkm7XN.js";import"./Svg-C4oDspiZ.js";import"./px2rem-C0KbprIx.js";import"./components-DVWFiYX9.js";import"./Tooltip-DmexsGXa.js";import"./useTooltip-zhalwtHX.js";import"./getTransformFromPlacement-CzfDbuzk.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./mergeStyles-5gv1PMUZ.js";import"./Box-B_4akQ8l.js";import"./index-J-LHz1mZ.js";import"./flex-CpiPB0UP.js";import"./grid-BuW9frld.js";import"./gap-BWoDSg_j.js";import"./useCloseOnEscape-D25Ictg_.js";import"./Popper-BzLEch7y.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-B0Upbchh.js";import"./BaseButton-Dfy8SrRU.js";import"./Button-DMyY4YCV.js";const W={title:"Testing/Preview/Side Panel",component:o,parameters:{chromatic:{disable:!1}}},r=()=>e.jsx(l,{children:e.jsx(n,{rowProps:[{label:"Standard Variant",props:{variant:"standard"}},{label:"Alternate Variant",props:{variant:"alternate"}},{label:"Standard Variant (Dark Mode)",props:{variant:"standard",darkMode:!0}},{label:"Alternate Variant (Dark Mode)",props:{variant:"alternate",darkMode:!0}}],columnProps:d({expanded:[{label:"Collapsed",value:!1},{label:"Expanded",value:!0},{label:"",value:void 0}],origin:[{label:"(left)",value:"left"},{label:"(right)",value:"right"}]},({expanded:a,defaultExpanded:t})=>!(a!==void 0&&t!==void 0||a===void 0&&t===void 0)),children:({darkMode:a,...t})=>e.jsx(i,{darkMode:a,children:e.jsx("div",{style:{height:480},children:e.jsx(o,{...t,touched:!1,children:e.jsx(o.ToggleButton,{"aria-label":"toggle button"})})})})})});r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => <StaticStates>
    <ComponentStatesTable rowProps={[{
    label: 'Standard Variant',
    props: {
      variant: 'standard'
    }
  }, {
    label: 'Alternate Variant',
    props: {
      variant: 'alternate'
    }
  }, {
    label: 'Standard Variant (Dark Mode)',
    props: {
      variant: 'standard',
      darkMode: true
    }
  }, {
    label: 'Alternate Variant (Dark Mode)',
    props: {
      variant: 'alternate',
      darkMode: true
    }
  }]} columnProps={permutateProps({
    expanded: [{
      label: 'Collapsed',
      value: false
    }, {
      label: 'Expanded',
      value: true
    }, {
      label: '',
      value: undefined
    }],
    origin: [{
      label: '(left)',
      value: 'left'
    }, {
      label: '(right)',
      value: 'right'
    }]
  }, ({
    expanded,
    defaultExpanded
  }) => {
    // Don't show permutations of both values being defined (expanded prop always wins over defaultExpanded)
    if (expanded !== undefined && defaultExpanded !== undefined) {
      return false;
    }
    // Don't show if both are undefined
    if (expanded === undefined && defaultExpanded === undefined) {
      return false;
    }
    return true;
  })}>
      {({
      darkMode,
      ...props
    }) => <TestCellContainer darkMode={darkMode}>
          <div style={{
        height: 480
      }}>
            <SidePanel {...props} touched={false}>
              <SidePanel.ToggleButton aria-label="toggle button" />
            </SidePanel>
          </div>
        </TestCellContainer>}
    </ComponentStatesTable>
  </StaticStates>`,...r.parameters?.docs?.source}}};const X=["SidePanelStates"];export{r as SidePanelStates,X as __namedExportsOrder,W as default};
