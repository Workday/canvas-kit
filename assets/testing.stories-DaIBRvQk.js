import{j as a}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{T as p}from"./TestCellContainer-Dd27Fs02.js";import{A as r}from"./Avatar-mFLHmWTo.js";import{S as s}from"./StaticStates-AcfFnmoQ.js";import{C as l}from"./ComponentStatesTable-B9RO-Q5l.js";import"./CanvasProvider-Bm5TVIq9.js";import"./index-BOUtKXIx.js";import"./palette-C5_1-fXM.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./components-B3vWszzV.js";const h={title:"Testing/Indicators/Avatar",component:r,parameters:{chromatic:{disable:!1}}},e=()=>a.jsx(s,{children:a.jsx(l,{rowProps:[{label:"Light Mode",props:{}},{label:"Dark Mode",props:{darkMode:!0}}],columnProps:[{label:"Default",props:{variant:"blue"}},{label:"Amber",props:{variant:"amber"}},{label:"Teal",props:{variant:"teal"}},{label:"Purple",props:{variant:"purple"}},{label:"Magenta",props:{variant:"magenta"}},{label:"Green",props:{variant:"green"}}],children:({variant:t,darkMode:o})=>a.jsx(p,{darkMode:o,centerize:!0,children:a.jsx(r,{variant:t,name:"John Doe"})})})});e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
  return <StaticStates>
      <ComponentStatesTable rowProps={[{
      label: 'Light Mode',
      props: {}
    }, {
      label: 'Dark Mode',
      props: {
        darkMode: true
      }
    }]} columnProps={[{
      label: 'Default',
      props: {
        variant: 'blue'
      }
    }, {
      label: 'Amber',
      props: {
        variant: 'amber'
      }
    }, {
      label: 'Teal',
      props: {
        variant: 'teal'
      }
    }, {
      label: 'Purple',
      props: {
        variant: 'purple'
      }
    }, {
      label: 'Magenta',
      props: {
        variant: 'magenta'
      }
    }, {
      label: 'Green',
      props: {
        variant: 'green'
      }
    }]}>
        {({
        variant,
        darkMode
      }) => {
        return <TestCellContainer darkMode={darkMode} centerize>
              <Avatar variant={variant} name="John Doe" />
            </TestCellContainer>;
      }}
      </ComponentStatesTable>
    </StaticStates>;
}`,...e.parameters?.docs?.source}}};const x=["AvatarStates"];export{e as AvatarStates,x as __namedExportsOrder,h as default};
