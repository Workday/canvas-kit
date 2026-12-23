import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{r as m}from"./index-IfJi-UCQ.js";import{T as u}from"./TestCellContainer-DxrgKEnH.js";import{r as T}from"./reset-BzfAXRbp.js";import{T as d}from"./Tooltip-Dv-2SiJO.js";import{a as g}from"./cs-Dd8HC6uL.js";import{O as j}from"./OverflowTooltip-D9W3UZ0y.js";import{S as h}from"./SecondaryButton-CX0OggPO.js";import{p as y}from"./padding-5dj7qfRs.js";import{c as w}from"./index-BOUtKXIx.js";import{C as f}from"./Card-CfJjQrDN.js";import{a as x}from"./Popper-BqYJjvcq.js";import{T as b}from"./useTooltip-DKDD0uGM.js";import{S}from"./StaticStates-C_k2AB2a.js";import{b as O}from"./BaseButton-Dd1qvSQB.js";import"./CanvasProvider-c2BPZ9qm.js";import"./palette-C5_1-fXM.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./shape-VKa7qdny.js";import"./SystemIcon-BMoVjns7.js";import"./Svg-Cy_YpL17.js";import"./px2rem-C0KbprIx.js";import"./components-RKAKTu-n.js";import"./getTransformFromPlacement-BCTotoVu.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./Button-CYVjs8LF.js";import"./mergeStyles-BnWWTFNq.js";import"./Box-BCoC-v30.js";import"./index-J-LHz1mZ.js";import"./flex-DqxAu2BL.js";import"./grid-BOUhpstp.js";import"./Text-CMBdxoI4.js";import"./cornerShape-EDRPZOzF.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./isElementRTL-lizwOp5U.js";import"./gap-BWoDSg_j.js";import"./useCloseOnEscape-iIa1eIpa.js";const he={title:"Testing/Popups/Tooltip",component:d},P=g({background:w.bg.alt.default,padding:y.md}),s={render:()=>e.jsx(d,{title:"Test",children:e.jsx("span",{"data-testid":"non-interactive",children:"Non-interactive Tooltip"})})},a={render:()=>e.jsx("div",{className:P,children:e.jsx(d,{title:"Test",variant:"alt",children:e.jsx("span",{children:"Alt Tooltip"})})})},n={render:()=>e.jsx(j,{children:e.jsx(h,{"data-testid":"overflow-tooltip",icon:T,style:{maxWidth:200},children:"Super Mega Ultra Long Content With Max Width On The Button with Icon"})})},v=({darkMode:r})=>{const o=m.useRef(null),p=["top-start","top","top-end","right-start","right","right-end","bottom-end","bottom","bottom-start","left-end","left","left-start"];return e.jsx(u,{darkMode:r,children:e.jsxs("div",{style:{display:"inline-block",overflow:"auto",padding:100},children:[e.jsx(f,{ref:o,style:{width:300,height:300,display:"flex",alignItems:"center",justifyContent:"center"},children:e.jsx(f.Body,{children:"Target: We set font to sans serif so we don't have to wait for roboto to load"})}),p.map(t=>e.jsx(x,{placement:t,popperOptions:{modifiers:[{name:"flip",enabled:!1},{name:"preventOverflow",enabled:!1},{name:"fallbackModifier",enabled:!1}]},open:!0,anchorElement:o,children:e.jsx(b,{style:{fontFamily:"sans-serif"},transformOrigin:null,"data-color-mode":r?"dark":void 0,children:t})},t))]})})},i={parameters:{chromatic:{disable:!1}},render:()=>e.jsx(v,{})},l={parameters:{chromatic:{disable:!1}},render:()=>e.jsx(v,{darkMode:!0})},k=({darkMode:r})=>{const o=m.useRef(null);m.useEffect(()=>{document.body.setAttribute("data-whatinput","keyboard")},[]);const p=["top-start","top","top-end","right-start","right","right-end","bottom-end","bottom","bottom-start","left-end","left","left-start"];return e.jsx(u,{darkMode:r,children:e.jsx(S,{children:e.jsxs("div",{style:{display:"inline-block",overflow:"auto",padding:100},children:[e.jsx(h,{className:"focus",ref:o,cs:{[O.vars.background]:"transparent",width:300,height:300,display:"flex",alignItems:"center",justifyContent:"center",borderRadius:4},children:e.jsx("span",{style:{whiteSpace:"normal",textOverflow:"initial",overflow:"visible"},children:"Target: We set font to sans serif so we don't have to wait for roboto to load"})}),p.map(t=>e.jsx(x,{placement:t,popperOptions:{modifiers:[{name:"flip",enabled:!1},{name:"preventOverflow",enabled:!1},{name:"fallbackModifier",enabled:!1}]},open:!0,anchorElement:o,children:e.jsx(b,{style:{fontFamily:"sans-serif"},transformOrigin:null,"data-color-mode":r?"dark":void 0,children:t})},t))]})})})},c={parameters:{chromatic:{disable:!1}},render:()=>e.jsx(k,{})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <Tooltip title="Test">
        <span data-testid="non-interactive">Non-interactive Tooltip</span>
      </Tooltip>;
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <div className={styles}>
        <Tooltip title="Test" variant="alt">
          <span>Alt Tooltip</span>
        </Tooltip>
      </div>;
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <OverflowTooltip>
        <SecondaryButton data-testid="overflow-tooltip" icon={resetIcon} style={{
        maxWidth: 200
      }}>
          Super Mega Ultra Long Content With Max Width On The Button with Icon
        </SecondaryButton>
      </OverflowTooltip>;
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disable: false
    }
  },
  render: () => <PlacementsTest />
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disable: false
    }
  },
  render: () => <PlacementsTest darkMode />
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disable: false
    }
  },
  render: () => <PlacementsFocusTest />
}`,...c.parameters?.docs?.source}}};const xe=["NonInteractive","AltTooltip","Overflow","Placements","PlacementsInDarkMode","PlacementsFocus"];export{a as AltTooltip,s as NonInteractive,n as Overflow,i as Placements,c as PlacementsFocus,l as PlacementsInDarkMode,xe as __namedExportsOrder,he as default};
