import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{T as i}from"./TestCellContainer-Dd27Fs02.js";import{S as o}from"./SidePanel-DT1663BW.js";import{S as l}from"./StaticStates-AcfFnmoQ.js";import{C as n}from"./ComponentStatesTable-B9RO-Q5l.js";import{p as d}from"./permutateProps-CtMwpv-x.js";import"./CanvasProvider-Bm5TVIq9.js";import"./index-BOUtKXIx.js";import"./palette-C5_1-fXM.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./extend-CGXjlIc4.js";import"./SystemIcon-ByCc98-g.js";import"./Svg-CJfJ6HfB.js";import"./px2rem-C0KbprIx.js";import"./components-B3vWszzV.js";import"./Tooltip-DoM63pz8.js";import"./useTooltip-CLC97ZjR.js";import"./getTransformFromPlacement-D0Gm-7Kz.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./mergeStyles-CM7jwvOo.js";import"./Box-DcJw1WMC.js";import"./index-CjRKx2l9.js";import"./flex-BRSVrjeE.js";import"./grid-D0QC8MFa.js";import"./gap-BWoDSg_j.js";import"./useCloseOnEscape-C-OFmXbY.js";import"./Popper-CMK4Opjl.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-DHIsmJZ2.js";import"./BaseButton-B_vMsMag.js";import"./Button-Cphhqpdp.js";const W={title:"Testing/Preview/Side Panel",component:o,parameters:{chromatic:{disable:!1}}},r=()=>e.jsx(l,{children:e.jsx(n,{rowProps:[{label:"Standard Variant",props:{variant:"standard"}},{label:"Alternate Variant",props:{variant:"alternate"}},{label:"Standard Variant (Dark Mode)",props:{variant:"standard",darkMode:!0}},{label:"Alternate Variant (Dark Mode)",props:{variant:"alternate",darkMode:!0}}],columnProps:d({expanded:[{label:"Collapsed",value:!1},{label:"Expanded",value:!0},{label:"",value:void 0}],origin:[{label:"(left)",value:"left"},{label:"(right)",value:"right"}]},({expanded:a,defaultExpanded:t})=>!(a!==void 0&&t!==void 0||a===void 0&&t===void 0)),children:({darkMode:a,...t})=>e.jsx(i,{darkMode:a,children:e.jsx("div",{style:{height:480},children:e.jsx(o,{...t,touched:!1,children:e.jsx(o.ToggleButton,{"aria-label":"toggle button"})})})})})});r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => <StaticStates>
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
