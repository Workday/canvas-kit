import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{e as T}from"./index-IfJi-UCQ.js";import{c as v}from"./customThemes-DVWszF8o.js";import{T as m}from"./TestCellContainer-XV7M9WNb.js";import{T as r,B as w,R as I}from"./RightToLeft-D2U5gNdZ.js";import{c as S}from"./configure-1g-_BXg_.js";import{B as h}from"./Box-B_4akQ8l.js";import{p as o}from"./px2rem-C0KbprIx.js";import{S as x}from"./StaticStates-BWkD3mMq.js";import{C as u}from"./ComponentStatesTable-BpSk-Myc.js";import{g as p}from"./gap-BWoDSg_j.js";import"./palette-Cq_qhp9M.js";import"./CanvasProvider-i7ssEfjV.js";import"./index-BOUtKXIx.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./useListItemRegister-wYhRpv_B.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./useMount-CAK2BN3_.js";import"./components-DVWFiYX9.js";import"./useModalityType-vKGNJOLb.js";import"./useOverflowListItemMeasure-VFJkMXB8.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-USVM6ioV.js";import"./getTransformFromPlacement-CzfDbuzk.js";import"./useDisclosureModel-ySjWLcPL.js";import"./useTooltip-zhalwtHX.js";import"./mergeStyles-5gv1PMUZ.js";import"./flex-CpiPB0UP.js";import"./grid-BuW9frld.js";import"./useCloseOnEscape-D25Ictg_.js";import"./Popper-BzLEch7y.js";import"./isElementRTL-lizwOp5U.js";import"./Card-AJl-J00L.js";import"./Text-BexWHLUP.js";import"./cornerShape-CzQELUvv.js";import"./OverflowTooltip-Dz1SQqm3.js";import"./useListItemRovingFocus-_TtBRh9w.js";import"./useListItemSelect-BnE9OdlE.js";import"./SystemIcon-CeSkm7XN.js";import"./Svg-C4oDspiZ.js";import"./useReturnFocus-BZ3R4l7G.js";import"./useFocusRedirect-8qwPTg7c.js";import"./check-QC8iFsXl.js";import"./usePopupTarget-DiJRwjX0.js";import"./SecondaryButton-BIk1HXBl.js";import"./BaseButton-Dfy8SrRU.js";import"./Button-DMyY4YCV.js";import"./chevron-right-small-DVXOOI1w.js";import"./EllipsisText-CrFQoyLA.js";import"./chevron-down-small-BacEg8G-.js";import"./index-J-LHz1mZ.js";const g=150,Oe={title:"Testing/Preview/Tabs",component:r,parameters:{chromatic:{disable:!1,delay:g}}},c=(n={})=>e.jsx(x,{...n,children:e.jsx(u,{rowProps:[{label:"Filled No Icon",props:{variant:"filled",hasIcon:!1}},{label:"Outline No Icon",props:{variant:"outlined",hasIcon:!1}},{label:"Filled Icon",props:{variant:"filled",hasIcon:!0}},{label:"Outline Icon",props:{variant:"outlined",hasIcon:!0}},{label:"Filled No Icon (Dark Mode)",props:{variant:"filled",hasIcon:!1,darkMode:!0}},{label:"Outline No Icon (Dark Mode)",props:{variant:"outlined",hasIcon:!1,darkMode:!0}},{label:"Filled Icon (Dark Mode)",props:{variant:"filled",hasIcon:!0,darkMode:!0}},{label:"Outline Icon (Dark Mode)",props:{variant:"outlined",hasIcon:!0,darkMode:!0}}],columnProps:[{label:"Default",props:{"aria-selected":!1}},{label:"Selected",props:{"aria-selected":!0}},{label:"Focus",props:{className:"focus"}},{label:"Hover",props:{className:"hover"}},{label:"Disabled",props:{"aria-disabled":!0}}],children:({hasIcon:t,variant:f,darkMode:j,...d})=>e.jsx(m,{darkMode:j,children:e.jsx(r,{variant:f,children:e.jsxs(r.List,{children:[t?e.jsxs(r.Item,{...d,children:[e.jsx(r.Item.Icon,{icon:S}),e.jsx(r.Item.Text,{children:"Tab"})]}):e.jsx(r.Item,{...d,children:"Tab"}),e.jsx(r.Item,{children:"Tab 2"})]})})})})}),s={render:()=>e.jsxs(e.Fragment,{children:[e.jsx("h3",{children:"Default"}),e.jsx(c,{}),e.jsx("h3",{children:"Themed"}),e.jsx(c,{theme:{canvas:v}}),e.jsx("h3",{children:"RTL"}),e.jsx(c,{dir:"rtl"})]})},i={render:()=>e.jsxs(e.Fragment,{children:[e.jsx("h3",{children:"Left-to-right"}),e.jsx("div",{children:e.jsx(w,{})}),e.jsx("br",{}),e.jsx("h3",{children:"Right-to-left"}),e.jsx("div",{children:e.jsx(I,{})})]})},b=()=>{const[n]=T.useState([{id:"first",text:"First Tab",contents:"Contents of First Tab"},{id:"second",text:"Second Tab",contents:"Contents of Second Tab"},{id:"third",text:"Third Tab",contents:"Contents of Third Tab"},{id:"fourth",text:"Fourth Tab",contents:"Contents of Fourth Tab"},{id:"fifth",text:"Fifth Tab",contents:"Contents of Fifth Tab"},{id:"sixth",text:"Sixth Tab",contents:"Contents of Sixth Tab"},{id:"seventh",text:"Seventh Tab",contents:"Contents of Seventh Tab"}]);return e.jsxs(e.Fragment,{children:[e.jsxs(r,{items:n,children:[e.jsx(r.List,{overflowButton:e.jsx(r.OverflowButton,{children:"More"}),children:t=>e.jsx(r.Item,{children:t.text})}),e.jsx(r.Menu.Popper,{children:e.jsx(r.Menu.Card,{cs:{maxWidth:o(300),maxHeight:o(200)},children:e.jsx(r.Menu.List,{children:t=>e.jsx(r.Menu.Item,{children:t.text})})})}),e.jsx(r.Panels,{children:t=>e.jsx(r.Panel,{cs:{marginBlockStart:p.lg},children:t.contents})})]}),e.jsxs(r,{variant:"filled",items:n,children:[e.jsx(r.List,{overflowButton:e.jsx(r.OverflowButton,{children:"More"}),cs:{marginBlockStart:p.lg},children:t=>e.jsx(r.Item,{children:t.text})}),e.jsx(r.Menu.Popper,{children:e.jsx(r.Menu.Card,{cs:{maxWidth:o(300),maxHeight:o(200)},children:e.jsx(r.Menu.List,{children:t=>e.jsx(r.Menu.Item,{children:t.text})})})}),e.jsx(r.Panels,{children:t=>e.jsx(r.Panel,{cs:{marginBlockStart:p.lg},children:t.contents})})]})]})},a={parameters:{chromatic:{viewports:[480,1200]}},render:()=>e.jsx(h,{cs:{width:o(360)},children:e.jsx(b,{})})},l={render:()=>e.jsx(x,{children:e.jsx(u,{rowProps:[{label:"100%",props:{width:"100%"}},{label:"500px",props:{width:"500px"}},{label:"360px",props:{width:"360px"}},{label:"150px",props:{width:"150px"}}],columnProps:[{label:"Overflow Tabs",props:{}}],children:({width:n})=>e.jsx(m,{children:e.jsx(h,{cs:{width:n},children:e.jsx(b,{})})})})})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <>
      <h3>Default</h3>
      <TabsExample />
      <h3>Themed</h3>
      <TabsExample theme={{
      canvas: customColorTheme
    }} />
      <h3>RTL</h3>
      <TabsExample dir="rtl" />
    </>
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <>
        <h3>Left-to-right</h3>
        <div>
          <Basic />
        </div>
        <br />
        <h3>Right-to-left</h3>
        <div>
          <RightToLeft />
        </div>
      </>;
  }
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      viewports: [480, 1200]
    }
  },
  render: () => {
    return <Box cs={{
      width: px2rem(360)
    }}>
        <OverflowTabs />
      </Box>;
  }
}`,...a.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <StaticStates>
        <ComponentStatesTable rowProps={[{
        label: '100%',
        props: {
          width: '100%'
        }
      }, {
        label: '500px',
        props: {
          width: '500px'
        }
      }, {
        label: '360px',
        props: {
          width: '360px'
        }
      }, {
        label: '150px',
        props: {
          width: '150px'
        }
      }]} columnProps={[{
        label: 'Overflow Tabs',
        props: {}
      }]}>
          {({
          width
        }) => <TestCellContainer>
              <Box cs={{
            width
          }}>
                <OverflowTabs />
              </Box>
            </TestCellContainer>}
        </ComponentStatesTable>
      </StaticStates>;
  }
}`,...l.parameters?.docs?.source}}};const Pe=["TabStates","Bidirectionality","Overflow","ContainerWidth"];export{i as Bidirectionality,l as ContainerWidth,a as Overflow,s as TabStates,Pe as __namedExportsOrder,Oe as default};
