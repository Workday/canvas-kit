import{j as t}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{T as n}from"./TestCellContainer-XV7M9WNb.js";import{S as a}from"./SidePanel-D1JHcquK.js";import{S as r}from"./StaticStates-BWkD3mMq.js";import{C as l}from"./ComponentStatesTable-BpSk-Myc.js";import{p as d}from"./padding-5dj7qfRs.js";import"./CanvasProvider-i7ssEfjV.js";import"./index-BOUtKXIx.js";import"./palette-Cq_qhp9M.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./shape-VKa7qdny.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./TypeLevelComponents-C_IBWpdz.js";import"./Text-BexWHLUP.js";import"./components-DVWFiYX9.js";import"./mergeStyles-5gv1PMUZ.js";import"./Box-B_4akQ8l.js";import"./index-J-LHz1mZ.js";import"./flex-CpiPB0UP.js";import"./grid-BuW9frld.js";import"./sidebar-right-CoCsladR.js";import"./SystemIcon-CeSkm7XN.js";import"./Svg-C4oDspiZ.js";import"./px2rem-C0KbprIx.js";import"./Tooltip-DmexsGXa.js";import"./useTooltip-zhalwtHX.js";import"./getTransformFromPlacement-CzfDbuzk.js";import"./useDisclosureModel-ySjWLcPL.js";import"./gap-BWoDSg_j.js";import"./useCloseOnEscape-D25Ictg_.js";import"./Popper-BzLEch7y.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-B0Upbchh.js";import"./BaseButton-Dfy8SrRU.js";import"./Button-DMyY4YCV.js";const X={title:"Testing/Containers/Side Panel",component:a,parameters:{chromatic:{disable:!1}}},e={render:()=>t.jsx(r,{children:t.jsx(l,{rowProps:[{label:"Default",props:{initialTransitionState:"expanded"}},{label:"With Heading",props:{header:"Navigation",initialTransitionState:"expanded"}},{label:"With White Background",props:{header:"Navigation",initialTransitionState:"expanded",variant:"alternate"}},{label:"With On Toggle Click",props:{header:"Navigation",initialTransitionState:"expanded",variant:"standard",onToggleClick:()=>console.log("click toggle button")}},{label:"With open direction from right",props:{header:"Navigation",initialTransitionState:"expanded",variant:"standard",onToggleClick:()=>console.log("click toggle button"),origin:"end"}},{label:"With custom padding",props:{header:"Navigation",initialTransitionState:"expanded",variant:"standard",onToggleClick:()=>console.log("click toggle button"),padding:d.xs}},{label:"With custom open width",props:{header:"Navigation",initialTransitionState:"expanded",variant:"alternate",onToggleClick:()=>console.log("click toggle button"),expandedWidth:350}},{label:"When closed",props:{header:"Navigation",initialTransitionState:"collapsed",onToggleClick:()=>console.log("click toggle button")}}],columnProps:[{label:"Light Mode",props:{}},{label:"Dark Mode",props:{darkMode:!0}}],children:({darkMode:o,...i})=>t.jsx(n,{darkMode:o,children:t.jsx("div",{style:{position:"relative",height:200},children:t.jsxs(a,{initialTransitionState:i.initialTransitionState,origin:i.origin,cs:{padding:i.padding?i.padding:"none"},expandedWidth:i.expandedWidth,...i,children:[i.header&&t.jsx(a.Heading,{children:i.header}),i.onToggleClick&&t.jsx(a.ToggleButton,{"aria-label":"Collapse View"}),i.initialTransitionState!=="collapsed"&&"Panel Content"]})})})})})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => <StaticStates>
      <ComponentStatesTable rowProps={[{
      label: 'Default',
      props: {
        initialTransitionState: 'expanded'
      }
    }, {
      label: 'With Heading',
      props: {
        header: 'Navigation',
        initialTransitionState: 'expanded'
      }
    }, {
      label: 'With White Background',
      props: {
        header: 'Navigation',
        initialTransitionState: 'expanded',
        variant: 'alternate'
      }
    }, {
      label: 'With On Toggle Click',
      props: {
        header: 'Navigation',
        initialTransitionState: 'expanded',
        variant: 'standard',
        onToggleClick: () => console.log('click toggle button')
      }
    }, {
      label: 'With open direction from right',
      props: {
        header: 'Navigation',
        initialTransitionState: 'expanded',
        variant: 'standard',
        onToggleClick: () => console.log('click toggle button'),
        origin: 'end'
      }
    }, {
      label: 'With custom padding',
      props: {
        header: 'Navigation',
        initialTransitionState: 'expanded',
        variant: 'standard',
        onToggleClick: () => console.log('click toggle button'),
        padding: system.padding.xs
      }
    }, {
      label: 'With custom open width',
      props: {
        header: 'Navigation',
        initialTransitionState: 'expanded',
        variant: 'alternate',
        onToggleClick: () => console.log('click toggle button'),
        expandedWidth: 350
      }
    }, {
      label: 'When closed',
      props: {
        header: 'Navigation',
        initialTransitionState: 'collapsed',
        onToggleClick: () => console.log('click toggle button')
      }
    }]} columnProps={[{
      label: 'Light Mode',
      props: {}
    }, {
      label: 'Dark Mode',
      props: {
        darkMode: true
      }
    }]}>
        {({
        darkMode,
        ...props
      }) => <TestCellContainer darkMode={darkMode}>
            <div style={{
          position: 'relative',
          height: 200
        }}>
              <SidePanel initialTransitionState={props.initialTransitionState} origin={props.origin} cs={{
            padding: props.padding ? props.padding : 'none'
          }} expandedWidth={props.expandedWidth} {...props}>
                {props.header && <SidePanel.Heading>{props.header}</SidePanel.Heading>}
                {props.onToggleClick && <SidePanel.ToggleButton aria-label="Collapse View" />}
                {props.initialTransitionState !== 'collapsed' && 'Panel Content'}
              </SidePanel>
            </div>
          </TestCellContainer>}
      </ComponentStatesTable>
    </StaticStates>
}`,...e.parameters?.docs?.source}}};const Y=["SidePanelStates"];export{e as SidePanelStates,Y as __namedExportsOrder,X as default};
