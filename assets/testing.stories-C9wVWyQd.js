import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{T as n}from"./TestCellContainer-Dd27Fs02.js";import{L as o}from"./LoadingDots-DyAylEKu.js";import{S as s}from"./StaticStates-AcfFnmoQ.js";import{C as i}from"./ComponentStatesTable-B9RO-Q5l.js";import"./CanvasProvider-Bm5TVIq9.js";import"./index-BOUtKXIx.js";import"./palette-C5_1-fXM.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./components-B3vWszzV.js";const x={title:"Testing/Indicators/Loading Dots",component:o,parameters:{ReadmePath:"react/loading-dots",chromatic:{disable:!1}}},r={render:()=>e.jsx(s,{children:e.jsx(i,{rowProps:[{label:"Default",props:{}},{label:"Inverse",props:{variant:"inverse"}}],columnProps:[{label:"Light Mode",props:{}},{label:"Dark Mode",props:{darkMode:!0}}],children:({darkMode:a,...t})=>e.jsx(n,{darkMode:a,variant:t.variant,centerize:!0,children:e.jsx(o,{...t})})})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <StaticStates>
      <ComponentStatesTable rowProps={[{
      label: 'Default',
      props: {}
    }, {
      label: 'Inverse',
      props: {
        variant: 'inverse'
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
      }) => <TestCellContainer darkMode={darkMode} variant={props.variant} centerize>
            <LoadingDots {...props} />
          </TestCellContainer>}
      </ComponentStatesTable>
    </StaticStates>
}`,...r.parameters?.docs?.source}}};const L=["LoadingDotsStates"];export{r as LoadingDotsStates,L as __namedExportsOrder,x as default};
