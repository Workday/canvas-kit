import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{e as u}from"./index-IfJi-UCQ.js";import{c as T}from"./customThemes-B-LzY0T2.js";import{T as c}from"./TestCellContainer-DxrgKEnH.js";import{T as t,B as j,R as w}from"./RightToLeft-C0G0zV_E.js";import{c as S}from"./configure-s36uOPnG.js";import{B as d}from"./Box-BCoC-v30.js";import{p as l}from"./px2rem-C0KbprIx.js";import{S as h}from"./StaticStates-C_k2AB2a.js";import{C as x}from"./ComponentStatesTable-BJxE4d7i.js";import{g as v}from"./gap-BWoDSg_j.js";import"./palette-C5_1-fXM.js";import"./CanvasProvider-c2BPZ9qm.js";import"./index-BOUtKXIx.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./useListItemRegister-B8I2ZRXX.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./useMount-CAK2BN3_.js";import"./components-RKAKTu-n.js";import"./useOverflowListItemMeasure-DRpG-PxZ.js";import"./bundle.esm-C4XAbbi1.js";import"./useModalityType-vKGNJOLb.js";import"./Menu-YgjysiRx.js";import"./getTransformFromPlacement-BCTotoVu.js";import"./useDisclosureModel-ySjWLcPL.js";import"./useTooltip-DKDD0uGM.js";import"./mergeStyles-BnWWTFNq.js";import"./flex-DqxAu2BL.js";import"./grid-BOUhpstp.js";import"./useCloseOnEscape-iIa1eIpa.js";import"./Popper-BqYJjvcq.js";import"./isElementRTL-lizwOp5U.js";import"./Card-CfJjQrDN.js";import"./Text-CMBdxoI4.js";import"./cornerShape-EDRPZOzF.js";import"./OverflowTooltip-D9W3UZ0y.js";import"./useListItemRovingFocus-Cfi2Nstv.js";import"./useListItemSelect-GWXeP4tt.js";import"./SystemIcon-BMoVjns7.js";import"./Svg-Cy_YpL17.js";import"./useReturnFocus-CjpqtScl.js";import"./useFocusRedirect-D-Ei1gg_.js";import"./check-Cl2_T5pt.js";import"./usePopupTarget-nA7R1HZy.js";import"./SecondaryButton-CX0OggPO.js";import"./BaseButton-Dd1qvSQB.js";import"./Button-CYVjs8LF.js";import"./chevron-right-small-iNJ6SysK.js";import"./EllipsisText-CQNHKz6F.js";import"./chevron-down-small-C0Hc1QWf.js";import"./index-J-LHz1mZ.js";const C=150,Fe={title:"Testing/Containers/Tabs",component:t,parameters:{chromatic:{disable:!1,delay:C}}},p=(o={})=>e.jsx(h,{...o,children:e.jsx(x,{rowProps:[{label:"Default",props:{hasIcon:!1}},{label:"Icon",props:{hasIcon:!0}},{label:"Default (Dark Mode)",props:{hasIcon:!1,darkMode:!0}},{label:"Icon (Dark Mode)",props:{hasIcon:!0,darkMode:!0}}],columnProps:[{label:"Default",props:{"aria-selected":!1}},{label:"Selected",props:{"aria-selected":!0}},{label:"Focus",props:{className:"focus"}},{label:"Hover",props:{className:"hover"}},{label:"Disabled",props:{"aria-disabled":!0}}],children:({hasIcon:r,darkMode:f,...m})=>e.jsx(c,{darkMode:f,children:e.jsx(t,{children:e.jsxs(t.List,{children:[r?e.jsxs(t.Item,{...m,children:[e.jsx(t.Item.Icon,{icon:S}),e.jsx(t.Item.Text,{children:"Icon"})]}):e.jsx(t.Item,{...m,children:"Tab"}),e.jsx(t.Item,{children:"Tab 2"})]})})})})}),n={render:()=>e.jsxs(e.Fragment,{children:[e.jsx("h3",{children:"Default"}),e.jsx(p,{}),e.jsx("h3",{children:"Themed"}),e.jsx(p,{theme:{canvas:T}}),e.jsx("h3",{children:"RTL"}),e.jsx(p,{dir:"rtl"})]})},s={render:()=>e.jsxs(e.Fragment,{children:[e.jsx("h3",{children:"Left-to-right"}),e.jsx("div",{children:e.jsx(j,{})}),e.jsx("br",{}),e.jsx("h3",{children:"Right-to-left"}),e.jsx("div",{children:e.jsx(w,{})})]})},b=()=>{const[o]=u.useState([{id:"first",text:"First Tab",contents:"Contents of First Tab"},{id:"second",text:"Second Tab",contents:"Contents of Second Tab"},{id:"third",text:"Third Tab",contents:"Contents of Third Tab"},{id:"fourth",text:"Fourth Tab",contents:"Contents of Fourth Tab"},{id:"fifth",text:"Fifth Tab",contents:"Contents of Fifth Tab"},{id:"sixth",text:"Sixth Tab",contents:"Contents of Sixth Tab"},{id:"seventh",text:"Seventh Tab",contents:"Contents of Seventh Tab"}]);return e.jsxs(t,{items:o,children:[e.jsx(t.List,{overflowButton:e.jsx(t.OverflowButton,{children:"More"}),children:r=>e.jsx(t.Item,{children:r.text})}),e.jsx(t.Menu.Popper,{children:e.jsx(t.Menu.Card,{cs:{maxWidth:l(300),maxHeight:l(200)},children:e.jsx(t.Menu.List,{children:r=>e.jsx(t.Menu.Item,{children:r.text})})})}),e.jsx(t.Panels,{children:r=>e.jsx(t.Panel,{cs:{marginBlockStart:v.lg},children:r.contents})})]})},i={parameters:{chromatic:{viewports:[480,1200]}},render:()=>e.jsx(d,{cs:{width:l(360)},children:e.jsx(b,{})})},a={render:()=>e.jsx(h,{children:e.jsx(x,{rowProps:[{label:"100%",props:{width:"100%"}},{label:"500px",props:{width:"500px"}},{label:"360px",props:{width:"360px"}},{label:"150px",props:{width:"150px"}}],columnProps:[{label:"Overflow Tabs",props:{}}],children:({width:o})=>e.jsx(c,{children:e.jsx(d,{cs:{width:o},children:e.jsx(b,{})})})})})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}};const Le=["TabStates","Bidirectionality","Overflow","ContainerWidth"];export{s as Bidirectionality,a as ContainerWidth,i as Overflow,n as TabStates,Le as __namedExportsOrder,Fe as default};
