import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{T as l}from"./TestCellContainer-Dd27Fs02.js";import{E as a}from"./Expandable-DQ-xGTjB.js";import{u as p}from"./useDisclosureModel-ySjWLcPL.js";import{S as d}from"./StaticStates-AcfFnmoQ.js";import{C as n}from"./ComponentStatesTable-B9RO-Q5l.js";import{d as b}from"./depth-oIeCmrEF.js";import{C as m}from"./CanvasProvider-Bm5TVIq9.js";import"./cs-Dd8HC6uL.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./index-BOUtKXIx.js";import"./Avatar-mFLHmWTo.js";import"./components-B3vWszzV.js";import"./mergeStyles-CM7jwvOo.js";import"./Box-DcJw1WMC.js";import"./index-CjRKx2l9.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./useConstant-B_SD0x5s.js";import"./flex-BRSVrjeE.js";import"./grid-D0QC8MFa.js";import"./models-CHTjB2ql.js";import"./chevron-up-lwnM32Mx.js";import"./SystemIcon-ByCc98-g.js";import"./Svg-CJfJ6HfB.js";import"./px2rem-C0KbprIx.js";import"./TypeLevelComponents-BVyF9T-V.js";import"./Text-CndreLNL.js";import"./cornerShape-bQjISLlb.js";import"./useUniqueId-BoA5684E.js";import"./palette-C5_1-fXM.js";const K={title:"Testing/Containers/Expandable",component:a,parameters:{chromatic:{disable:!1}}},r=()=>{const i=p();return e.jsx(d,{children:e.jsx(n,{rowProps:[{label:"No Avatar",props:{}},{label:"Avatar",props:{avatar:!0}},{label:"Depth",props:{depth:b[3]}},{label:"RTL",props:{dir:"rtl"}},{label:"Dark Mode",props:{darkMode:!0}}],columnProps:[{label:"Closed",props:{visibility:"hidden",id:"1"}},{label:"Opened",props:{visibility:"visible",id:"1"}}],children:t=>{const s={visibility:t.visibility,id:t.id};return e.jsx(m,{dir:t?.dir,children:e.jsx(l,{darkMode:t.darkMode,children:e.jsxs(a,{model:{...i,state:s},cs:{boxShadow:t.depth},children:[e.jsxs(a.Target,{headingLevel:"h2",children:[e.jsx(a.Icon,{iconPosition:"start"}),t.avatar&&e.jsx(a.Avatar,{name:"Logan McNeil"}),e.jsx(a.Title,{children:"Hello"})]}),e.jsx(a.Content,{children:"Content"})]})})})}})})},o=()=>{const i=p();return e.jsx(d,{children:e.jsx(n,{rowProps:[{label:"No Avatar",props:{}},{label:"Avatar",props:{avatar:!0}},{label:"Depth",props:{depth:b[3]}},{label:"RTL",props:{dir:"rtl"}},{label:"Dark Mode",props:{darkMode:!0}}],columnProps:[{label:"Closed",props:{visibility:"hidden",id:"1"}},{label:"Opened",props:{visibility:"visible",id:"1"}}],children:t=>{const s={visibility:t.visibility,id:t.id};return e.jsx(m,{dir:t?.dir,children:e.jsx(l,{darkMode:t.darkMode,children:e.jsxs(a,{model:{...i,state:s},cs:{boxShadow:t.depth},children:[e.jsxs(a.Target,{headingLevel:"h3",children:[t?.avatar&&e.jsx(a.Avatar,{name:"Logan McNeil"}),e.jsx(a.Title,{children:"Hello"}),e.jsx(a.Icon,{iconPosition:"end"})]}),e.jsx(a.Content,{children:"Content"})]})})})}})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => {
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
