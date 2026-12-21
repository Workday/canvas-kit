import{j as r}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{T as a}from"./TestCellContainer-Dd27Fs02.js";import{B as e}from"./Banner-wRUOeZSE.js";import{S as s}from"./StaticStates-AcfFnmoQ.js";import{C as p}from"./ComponentStatesTable-B9RO-Q5l.js";import"./CanvasProvider-Bm5TVIq9.js";import"./index-BOUtKXIx.js";import"./palette-C5_1-fXM.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./components-B3vWszzV.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./mergeStyles-CM7jwvOo.js";import"./Box-DcJw1WMC.js";import"./index-CjRKx2l9.js";import"./flex-BRSVrjeE.js";import"./grid-D0QC8MFa.js";import"./exclamation-circle-BOBQELvb.js";import"./SystemIcon-ByCc98-g.js";import"./Svg-CJfJ6HfB.js";import"./px2rem-C0KbprIx.js";import"./exclamation-triangle-Ba9T3drF.js";import"./cornerShape-bQjISLlb.js";const O={title:"Testing/Indicators/Banner",component:e,parameters:{ReadmePath:"react/banner",chromatic:{disable:!1}}},o={render:()=>r.jsx(s,{children:r.jsx(p,{rowProps:[{label:"Default",props:{}},{label:"Error",props:{hasError:!0}}],columnProps:[{label:"Light Mode",props:{}},{label:"Dark Mode",props:{darkMode:!0}}],children:({darkMode:n,hasError:t})=>r.jsx(a,{darkMode:n,children:r.jsxs(e,{hasError:t,children:[r.jsx(e.Icon,{}),r.jsx(e.Label,{children:t?"3 Errors":"3 Warnings"}),r.jsx(e.ActionText,{})]})})})})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <StaticStates>
      <ComponentStatesTable rowProps={[{
      label: 'Default',
      props: {}
    }, {
      label: 'Error',
      props: {
        hasError: true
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
        hasError
      }) => <TestCellContainer darkMode={darkMode}>
            <Banner hasError={hasError}>
              <Banner.Icon />
              <Banner.Label>{hasError ? '3 Errors' : '3 Warnings'}</Banner.Label>
              <Banner.ActionText />
            </Banner>
          </TestCellContainer>}
      </ComponentStatesTable>
    </StaticStates>
}`,...o.parameters?.docs?.source}}};const q=["BannerStates"];export{o as BannerStates,q as __namedExportsOrder,O as default};
