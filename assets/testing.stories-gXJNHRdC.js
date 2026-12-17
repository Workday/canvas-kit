import{j as t}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{c as x}from"./customThemes-DVWszF8o.js";import{T as P}from"./TestCellContainer-XV7M9WNb.js";import{P as e,g as j,a as p,b as c}from"./Pagination-B0gPcGAS.js";import{S as C}from"./StaticStates-BWkD3mMq.js";import{C as S}from"./ComponentStatesTable-BpSk-Myc.js";import"./palette-Cq_qhp9M.js";import"./CanvasProvider-i7ssEfjV.js";import"./index-BOUtKXIx.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./components-DVWFiYX9.js";import"./mergeStyles-5gv1PMUZ.js";import"./Box-B_4akQ8l.js";import"./index-J-LHz1mZ.js";import"./useConstant-B_SD0x5s.js";import"./flex-CpiPB0UP.js";import"./grid-BuW9frld.js";import"./chevron-left-small-DvEVnjp2.js";import"./SystemIcon-CeSkm7XN.js";import"./Svg-C4oDspiZ.js";import"./px2rem-C0KbprIx.js";import"./chevron-right-small-DVXOOI1w.js";import"./TertiaryButton-B0Upbchh.js";import"./BaseButton-Dfy8SrRU.js";import"./Button-DMyY4YCV.js";import"./TypeLevelComponents-C_IBWpdz.js";import"./Text-BexWHLUP.js";import"./TextInput-He-IDpyR.js";import"./types-DXdjelYI.js";import"./cornerShape-CzQELUvv.js";const at={title:"Testing/Navigation/Pagination",component:e,parameters:{chromatic:{disable:!1}}},l=({dir:m="ltr",theme:h,darkMode:g})=>{const T=j(10,100),d=m==="rtl";return t.jsx(C,{theme:h,dir:m,style:{display:"inline-block"},children:t.jsx(S,{rowProps:[{label:"Step Controls",props:{}},{label:"Jump Controls",props:{shouldShowJumpControls:!0}},{label:"GoTo Form",props:{shouldShowJumpControls:!0,shouldShowGoToForm:!0}},{label:"Additional Details",props:{shouldShowJumpControls:!0,shouldShowGoToForm:!0,shouldShowAddtionalDetails:!0}}],columnProps:[{label:"First Page is Active",props:{}},{label:"Middle Page is Active",props:{initialCurrentPage:5}},{label:"Last Page is Active",props:{initialCurrentPage:10}}],children:o=>t.jsx(P,{darkMode:g,children:t.jsxs(e,{"aria-label":"Pagination",lastPage:T,rangeSize:3,initialCurrentPage:o.initialCurrentPage,children:[t.jsxs(e.Controls,{children:[o.shouldShowJumpControls&&t.jsx(e.JumpToFirstButton,{"aria-label":"First"}),t.jsx(e.StepToPreviousButton,{"aria-label":"Previous"}),t.jsx(e.PageList,{children:({state:r})=>r.range.map(u=>t.jsx(e.PageListItem,{children:t.jsx(e.PageButton,{"aria-label":`Page ${u}`,pageNumber:u})},u))}),t.jsx(e.StepToNextButton,{"aria-label":"Next"}),o.shouldShowJumpControls&&t.jsx(e.JumpToLastButton,{"aria-label":"Last"}),o.shouldShowGoToForm&&t.jsxs(e.GoToForm,{children:[t.jsx(e.GoToTextInput,{"aria-label":"Go to page number"}),t.jsx(e.GoToLabel,{children:()=>d?"من 100 صفحات":"of 100 pages"})]})]}),t.jsx(e.AdditionalDetails,{shouldHideDetails:!o.shouldShowAddtionalDetails,children:({state:r})=>d?`${p(r.currentPage,10,100)}-${c(r.currentPage,10)} من 100 صفحات`:`${c(r.currentPage,10)}-${p(r.currentPage,10,100)} of 100 pages`})]})})})})},a={render:()=>t.jsxs(t.Fragment,{children:[t.jsx("h2",{children:"Left-To-Right Pagination"}),t.jsx(l,{dir:"ltr"})]})},s={render:()=>t.jsxs(t.Fragment,{children:[t.jsx("h2",{children:"Themed"}),t.jsx(l,{theme:{canvas:x}})]})},n={render:()=>t.jsxs(t.Fragment,{children:[t.jsx("h2",{children:"Right-To-Left Pagination"}),t.jsx(l,{dir:"rtl"})]})},i={render:()=>t.jsxs(t.Fragment,{children:[t.jsx("h2",{children:"Left-To-Right Pagination"}),t.jsx(l,{dir:"ltr",darkMode:!0})]})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <>
        <h2>Left-To-Right Pagination</h2>
        <TableRenderer dir="ltr" />
      </>;
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <>
        <h2>Themed</h2>
        <TableRenderer theme={{
        canvas: customColorTheme
      }} />
      </>;
  }
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <>
        <h2>Right-To-Left Pagination</h2>
        <TableRenderer dir="rtl" />
      </>;
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <>
        <h2>Left-To-Right Pagination</h2>
        <TableRenderer dir="ltr" darkMode />
      </>;
  }
}`,...i.parameters?.docs?.source}}};const st=["VisualStatesLeftToRight","VisualStatesThemed","VisualStatesRightToLeft","PaginationDarkModeStates"];export{i as PaginationDarkModeStates,a as VisualStatesLeftToRight,n as VisualStatesRightToLeft,s as VisualStatesThemed,st as __namedExportsOrder,at as default};
