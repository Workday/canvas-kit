import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{T as l}from"./TestCellContainer-XV7M9WNb.js";import{E as a}from"./Expandable-ccCMrtnd.js";import{u as p}from"./useDisclosureModel-ySjWLcPL.js";import{S as d}from"./StaticStates-BWkD3mMq.js";import{C as n}from"./ComponentStatesTable-BpSk-Myc.js";import{d as b}from"./depth-oIeCmrEF.js";import{C as m}from"./CanvasProvider-i7ssEfjV.js";import"./cs-Dd8HC6uL.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./index-BOUtKXIx.js";import"./Avatar-EFf_Td65.js";import"./components-DVWFiYX9.js";import"./mergeStyles-5gv1PMUZ.js";import"./Box-B_4akQ8l.js";import"./index-J-LHz1mZ.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./useConstant-B_SD0x5s.js";import"./flex-CpiPB0UP.js";import"./grid-BuW9frld.js";import"./models-CHTjB2ql.js";import"./chevron-up-D5huR867.js";import"./SystemIcon-CeSkm7XN.js";import"./Svg-C4oDspiZ.js";import"./px2rem-C0KbprIx.js";import"./TypeLevelComponents-C_IBWpdz.js";import"./Text-BexWHLUP.js";import"./cornerShape-CzQELUvv.js";import"./useUniqueId-BoA5684E.js";import"./palette-Cq_qhp9M.js";const K={title:"Testing/Containers/Expandable",component:a,parameters:{chromatic:{disable:!1}}},r=()=>{const i=p();return e.jsx(d,{children:e.jsx(n,{rowProps:[{label:"No Avatar",props:{}},{label:"Avatar",props:{avatar:!0}},{label:"Depth",props:{depth:b[3]}},{label:"RTL",props:{dir:"rtl"}},{label:"Dark Mode",props:{darkMode:!0}}],columnProps:[{label:"Closed",props:{visibility:"hidden",id:"1"}},{label:"Opened",props:{visibility:"visible",id:"1"}}],children:t=>{const s={visibility:t.visibility,id:t.id};return e.jsx(m,{dir:t?.dir,children:e.jsx(l,{darkMode:t.darkMode,children:e.jsxs(a,{model:{...i,state:s},cs:{boxShadow:t.depth},children:[e.jsxs(a.Target,{headingLevel:"h2",children:[e.jsx(a.Icon,{iconPosition:"start"}),t.avatar&&e.jsx(a.Avatar,{name:"Logan McNeil"}),e.jsx(a.Title,{children:"Hello"})]}),e.jsx(a.Content,{children:"Content"})]})})})}})})},o=()=>{const i=p();return e.jsx(d,{children:e.jsx(n,{rowProps:[{label:"No Avatar",props:{}},{label:"Avatar",props:{avatar:!0}},{label:"Depth",props:{depth:b[3]}},{label:"RTL",props:{dir:"rtl"}},{label:"Dark Mode",props:{darkMode:!0}}],columnProps:[{label:"Closed",props:{visibility:"hidden",id:"1"}},{label:"Opened",props:{visibility:"visible",id:"1"}}],children:t=>{const s={visibility:t.visibility,id:t.id};return e.jsx(m,{dir:t?.dir,children:e.jsx(l,{darkMode:t.darkMode,children:e.jsxs(a,{model:{...i,state:s},cs:{boxShadow:t.depth},children:[e.jsxs(a.Target,{headingLevel:"h3",children:[t?.avatar&&e.jsx(a.Avatar,{name:"Logan McNeil"}),e.jsx(a.Title,{children:"Hello"}),e.jsx(a.Icon,{iconPosition:"end"})]}),e.jsx(a.Content,{children:"Content"})]})})})}})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => {
  const model = useDisclosureModel();
  return <StaticStates>
      <ComponentStatesTable rowProps={[{
      label: 'No Avatar',
      props: {}
    }, {
      label: 'Avatar',
      props: {
        avatar: true
      }
    }, {
      label: 'Depth',
      props: {
        depth: system.depth[3]
      }
    }, {
      label: 'RTL',
      props: {
        dir: 'rtl'
      }
    }, {
      label: 'Dark Mode',
      props: {
        darkMode: true
      }
    }]} columnProps={[{
      label: 'Closed',
      props: {
        visibility: 'hidden',
        id: '1'
      }
    }, {
      label: 'Opened',
      props: {
        visibility: 'visible',
        id: '1'
      }
    }]}>
        {props => {
        const state = {
          visibility: props.visibility,
          id: props.id
        };
        return <CanvasProvider dir={props?.dir}>
              <TestCellContainer darkMode={props.darkMode}>
                <Expandable model={{
              ...model,
              state
            }} cs={{
              boxShadow: props.depth
            }}>
                  <Expandable.Target headingLevel="h2">
                    <Expandable.Icon iconPosition="start" />
                    {props.avatar && <Expandable.Avatar name="Logan McNeil" />}
                    <Expandable.Title>Hello</Expandable.Title>
                  </Expandable.Target>
                  <Expandable.Content>Content</Expandable.Content>
                </Expandable>
              </TestCellContainer>
            </CanvasProvider>;
      }}
      </ComponentStatesTable>
    </StaticStates>;
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`() => {
  const model = useDisclosureModel();
  return <StaticStates>
      <ComponentStatesTable rowProps={[{
      label: 'No Avatar',
      props: {}
    }, {
      label: 'Avatar',
      props: {
        avatar: true
      }
    }, {
      label: 'Depth',
      props: {
        depth: system.depth[3]
      }
    }, {
      label: 'RTL',
      props: {
        dir: 'rtl'
      }
    }, {
      label: 'Dark Mode',
      props: {
        darkMode: true
      }
    }]} columnProps={[{
      label: 'Closed',
      props: {
        visibility: 'hidden',
        id: '1'
      }
    }, {
      label: 'Opened',
      props: {
        visibility: 'visible',
        id: '1'
      }
    }]}>
        {props => {
        const state = {
          visibility: props.visibility,
          id: props.id
        };
        return <CanvasProvider dir={props?.dir}>
              <TestCellContainer darkMode={props.darkMode}>
                <Expandable model={{
              ...model,
              state
            }} cs={{
              boxShadow: props.depth
            }}>
                  <Expandable.Target headingLevel="h3">
                    {props?.avatar && <Expandable.Avatar name="Logan McNeil" />}
                    <Expandable.Title>Hello</Expandable.Title>
                    <Expandable.Icon iconPosition="end" />
                  </Expandable.Target>
                  <Expandable.Content>Content</Expandable.Content>
                </Expandable>
              </TestCellContainer>
            </CanvasProvider>;
      }}
      </ComponentStatesTable>
    </StaticStates>;
}`,...o.parameters?.docs?.source}}};const Q=["StartIcon","EndIcon"];export{o as EndIcon,r as StartIcon,Q as __namedExportsOrder,K as default};
