import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{T as p}from"./TestCellContainer-DxrgKEnH.js";import{S as t}from"./SelectionGroup-BW8cbcfs.js";import{S as c}from"./StaticStates-C_k2AB2a.js";import{C as m}from"./ComponentStatesTable-BJxE4d7i.js";import{p as S}from"./permutateProps-CtMwpv-x.js";import"./CanvasProvider-c2BPZ9qm.js";import"./index-BOUtKXIx.js";import"./palette-C5_1-fXM.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./square-JcMDCNn1.js";import"./SystemIcon-BMoVjns7.js";import"./Svg-Cy_YpL17.js";import"./px2rem-C0KbprIx.js";import"./components-RKAKTu-n.js";import"./useListItemRegister-B8I2ZRXX.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./useMount-CAK2BN3_.js";import"./useListItemRovingFocus-Cfi2Nstv.js";import"./isElementRTL-lizwOp5U.js";import"./useListItemSelect-GWXeP4tt.js";import"./cornerShape-EDRPZOzF.js";const U={title:"Testing/Labs/Selection Group",component:t,parameters:{chromatic:{disable:!1}}},h=[{label:"Default",props:{}},{label:"Hover",props:{itemProps:{className:"hover"}}},{label:"Focus",props:{itemProps:{className:"focus"}}},{label:"Active",props:{itemProps:{className:"active"}}},{label:"Disabled",props:{disabled:!0}}],b=({darkMode:o})=>e.jsx(c,{children:e.jsx(m,{rowProps:S({initialSelectedIds:[{value:[],label:"Nothing selected"},{value:["option-a"],label:"First selected"},{value:["option-b"],label:"Second selected"}]}),columnProps:h,children:({itemProps:r,...u})=>e.jsx(p,{darkMode:o,children:e.jsx(t,{shouldSelect:()=>!1,mode:"single",width:"content",...u,children:e.jsxs(t.List,{"aria-label":"Single select states",children:[e.jsx(t.Item,{"data-id":"option-a",children:"Option A"}),e.jsx(t.Item,{"data-id":"option-b",...r,children:"Option B"}),e.jsx(t.Item,{"data-id":"option-c",children:"Option C"})]})})})})}),a={render:()=>e.jsx(b,{})},l={render:()=>e.jsx(b,{darkMode:!0})},M=({darkMode:o})=>e.jsx(c,{children:e.jsx(m,{rowProps:S({initialSelectedIds:[{value:[],label:"Nothing selected"},{value:["option-a"],label:"First selected"},{value:["option-a","option-b"],label:"First and second selected"}]}),columnProps:h,children:({itemProps:r,...u})=>e.jsx(p,{darkMode:o,children:e.jsx(t,{shouldSelect:()=>!1,mode:"multiple",width:"content",...u,children:e.jsxs(t.List,{"aria-label":"Multi select states",children:[e.jsx(t.Item,{"data-id":"option-a",children:"Option A"}),e.jsx(t.Item,{"data-id":"option-b",...r,children:"Option B"}),e.jsx(t.Item,{"data-id":"option-c",children:"Option C"})]})})})})}),s={render:()=>e.jsx(M,{})},i={render:()=>e.jsx(M,{darkMode:!0})},n={render:()=>e.jsx(c,{children:e.jsx(m,{rowProps:[{label:"Content",props:{width:"content"}},{label:"Equal",props:{width:"equal"}},{label:"Column",props:{width:"column"}},{label:"Content (Dark Mode)",props:{width:"content",darkMode:!0}},{label:"Equal (Dark Mode)",props:{width:"equal",darkMode:!0}},{label:"Column (Dark Mode)",props:{width:"column",darkMode:!0}}],columnProps:[{label:"",props:{}}],children:({darkMode:o,...r})=>e.jsx(p,{darkMode:o,children:e.jsx(t,{shouldSelect:()=>!1,mode:"single",initialSelectedIds:["short"],...r,children:e.jsxs(t.List,{"aria-label":"Width states",children:[e.jsx(t.Item,{"data-id":"short",children:"Short"}),e.jsx(t.Item,{"data-id":"medium",children:"Medium Length"}),e.jsx(t.Item,{"data-id":"long",children:"A Much Longer Label"})]})})})})})},d={render:()=>e.jsx(c,{children:e.jsx(m,{rowProps:[{label:"Default",props:{}},{label:"Error",props:{error:"error"}},{label:"Caution",props:{error:"caution"}},{label:"Default (Dark Mode)",props:{darkMode:!0}},{label:"Error (Dark Mode)",props:{error:"error",darkMode:!0}},{label:"Caution (Dark Mode)",props:{error:"caution",darkMode:!0}}],columnProps:[{label:"",props:{}}],children:({darkMode:o,...r})=>e.jsx(p,{darkMode:o,children:e.jsx(t,{shouldSelect:()=>!1,mode:"single",initialSelectedIds:["option-a"],width:"content",...r,children:e.jsxs(t.List,{"aria-label":"Notification states",children:[e.jsx(t.Item,{"data-id":"option-a",children:"Option A"}),e.jsx(t.Item,{"data-id":"option-b",children:"Option B"})]})})})})})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <SingleSelectTest />
}`,...a.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <SingleSelectTest darkMode />
}`,...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <MultiSelectTest />
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <MultiSelectTest darkMode />
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <StaticStates>
      <ComponentStatesTable rowProps={[{
      label: 'Content',
      props: {
        width: 'content'
      }
    }, {
      label: 'Equal',
      props: {
        width: 'equal'
      }
    }, {
      label: 'Column',
      props: {
        width: 'column'
      }
    }, {
      label: 'Content (Dark Mode)',
      props: {
        width: 'content',
        darkMode: true
      }
    }, {
      label: 'Equal (Dark Mode)',
      props: {
        width: 'equal',
        darkMode: true
      }
    }, {
      label: 'Column (Dark Mode)',
      props: {
        width: 'column',
        darkMode: true
      }
    }]} columnProps={[{
      label: '',
      props: {}
    }]}>
        {({
        darkMode,
        ...props
      }) => <TestCellContainer darkMode={darkMode}>
            <SelectionGroup shouldSelect={() => false} mode="single" initialSelectedIds={['short']} {...props}>
              <SelectionGroup.List aria-label="Width states">
                <SelectionGroup.Item data-id="short">Short</SelectionGroup.Item>
                <SelectionGroup.Item data-id="medium">Medium Length</SelectionGroup.Item>
                <SelectionGroup.Item data-id="long">A Much Longer Label</SelectionGroup.Item>
              </SelectionGroup.List>
            </SelectionGroup>
          </TestCellContainer>}
      </ComponentStatesTable>
    </StaticStates>
}`,...n.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <StaticStates>
      <ComponentStatesTable rowProps={[{
      label: 'Default',
      props: {}
    }, {
      label: 'Error',
      props: {
        error: 'error'
      }
    }, {
      label: 'Caution',
      props: {
        error: 'caution'
      }
    }, {
      label: 'Default (Dark Mode)',
      props: {
        darkMode: true
      }
    }, {
      label: 'Error (Dark Mode)',
      props: {
        error: 'error',
        darkMode: true
      }
    }, {
      label: 'Caution (Dark Mode)',
      props: {
        error: 'caution',
        darkMode: true
      }
    }]} columnProps={[{
      label: '',
      props: {}
    }]}>
        {({
        darkMode,
        ...props
      }) => <TestCellContainer darkMode={darkMode}>
            <SelectionGroup shouldSelect={() => false} mode="single" initialSelectedIds={['option-a']} width="content" {...props}>
              <SelectionGroup.List aria-label="Notification states">
                <SelectionGroup.Item data-id="option-a">Option A</SelectionGroup.Item>
                <SelectionGroup.Item data-id="option-b">Option B</SelectionGroup.Item>
              </SelectionGroup.List>
            </SelectionGroup>
          </TestCellContainer>}
      </ComponentStatesTable>
    </StaticStates>
}`,...d.parameters?.docs?.source}}};const V=["SingleSelectStates","SingleSelectStatesInDarkMode","MultiSelectStates","MultiSelectStatesInDarkMode","WidthStates","NotificationStates"];export{s as MultiSelectStates,i as MultiSelectStatesInDarkMode,d as NotificationStates,a as SingleSelectStates,l as SingleSelectStatesInDarkMode,n as WidthStates,V as __namedExportsOrder,U as default};
