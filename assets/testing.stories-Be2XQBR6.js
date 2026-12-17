import{j as r}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{T as a}from"./TestCellContainer-XV7M9WNb.js";import{B as e}from"./Banner-C-hoo7R_.js";import{S as s}from"./StaticStates-BWkD3mMq.js";import{C as p}from"./ComponentStatesTable-BpSk-Myc.js";import"./CanvasProvider-i7ssEfjV.js";import"./index-BOUtKXIx.js";import"./palette-Cq_qhp9M.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./components-DVWFiYX9.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./mergeStyles-5gv1PMUZ.js";import"./Box-B_4akQ8l.js";import"./index-J-LHz1mZ.js";import"./flex-CpiPB0UP.js";import"./grid-BuW9frld.js";import"./exclamation-circle-BXIhtNIh.js";import"./SystemIcon-CeSkm7XN.js";import"./Svg-C4oDspiZ.js";import"./px2rem-C0KbprIx.js";import"./exclamation-triangle-Ip2GmJG6.js";import"./cornerShape-CzQELUvv.js";const O={title:"Testing/Indicators/Banner",component:e,parameters:{ReadmePath:"react/banner",chromatic:{disable:!1}}},o={render:()=>r.jsx(s,{children:r.jsx(p,{rowProps:[{label:"Default",props:{}},{label:"Error",props:{hasError:!0}}],columnProps:[{label:"Light Mode",props:{}},{label:"Dark Mode",props:{darkMode:!0}}],children:({darkMode:n,hasError:t})=>r.jsx(a,{darkMode:n,children:r.jsxs(e,{hasError:t,children:[r.jsx(e.Icon,{}),r.jsx(e.Label,{children:t?"3 Errors":"3 Warnings"}),r.jsx(e.ActionText,{})]})})})})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
