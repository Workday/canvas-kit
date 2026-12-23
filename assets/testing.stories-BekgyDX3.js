import{j as r}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{T as a}from"./TestCellContainer-DxrgKEnH.js";import{B as e}from"./Banner-DJ8oeDFQ.js";import{S as s}from"./StaticStates-C_k2AB2a.js";import{C as p}from"./ComponentStatesTable-BJxE4d7i.js";import"./CanvasProvider-c2BPZ9qm.js";import"./index-BOUtKXIx.js";import"./palette-C5_1-fXM.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./components-RKAKTu-n.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./mergeStyles-BnWWTFNq.js";import"./Box-BCoC-v30.js";import"./index-J-LHz1mZ.js";import"./flex-DqxAu2BL.js";import"./grid-BOUhpstp.js";import"./exclamation-circle-n06gTl_w.js";import"./SystemIcon-BMoVjns7.js";import"./Svg-Cy_YpL17.js";import"./px2rem-C0KbprIx.js";import"./exclamation-triangle-C5PwkUm0.js";import"./cornerShape-EDRPZOzF.js";const O={title:"Testing/Indicators/Banner",component:e,parameters:{ReadmePath:"react/banner",chromatic:{disable:!1}}},o={render:()=>r.jsx(s,{children:r.jsx(p,{rowProps:[{label:"Default",props:{}},{label:"Error",props:{hasError:!0}}],columnProps:[{label:"Light Mode",props:{}},{label:"Dark Mode",props:{darkMode:!0}}],children:({darkMode:n,hasError:t})=>r.jsx(a,{darkMode:n,children:r.jsxs(e,{hasError:t,children:[r.jsx(e.Icon,{}),r.jsx(e.Label,{children:t?"3 Errors":"3 Warnings"}),r.jsx(e.ActionText,{})]})})})})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
