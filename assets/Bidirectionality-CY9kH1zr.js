import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as r}from"./index-3YbjYt95.js";import{ae as n}from"./index-hi5PfhbK.js";import{E as s}from"./union-DrKyhalc.js";import"./index-IfJi-UCQ.js";import{R as m}from"./RTL-BFYG4fdB.js";import"./iframe-q55qlSVT.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./sparkle-CvCkjYNC.js";import"./types-wqmYQQWa.js";import"./SystemIcon-DIgsue4L.js";import"./Svg-B2KIsxFe.js";import"./px2rem-C0KbprIx.js";import"./components-DUOzFe0v.js";import"./cs-CmRirKzJ.js";import"./StatusIndicator-BkhBAcdX.js";import"./Text-BVgtZ-1L.js";import"./mergeStyles-DxszKRfU.js";import"./Box-YlURQFCi.js";import"./index-DsKuT9Xg.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./useConstant-B_SD0x5s.js";import"./flex-CgZ4S_gB.js";import"./grid-BsKuiMAL.js";import"./cornerShape-CYZaReRQ.js";import"./index-C_4iH04t.js";import"./Card-DMsEWmlu.js";import"./document-Bmp3YBI-.js";import"./ExternalHyperlink-BSzy4ZSu.js";import"./Hyperlink-D9w66ptP.js";import"./external-link-ChL2h1Cn.js";import"./SecondaryButton-Dx9NCoZP.js";import"./BaseButton-CFpvHWYD.js";import"./Button-DqD2DFrz.js";import"./lerna-B166PIaT.js";import"./CanvasProvider-BMIH-yTg.js";import"./index-B2Oi_uCO.js";import"./Tooltip-CJ1LbrLU.js";import"./useTooltip-BihkAke5.js";import"./getTransformFromPlacement-CijIhTMM.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-DY2FVsX7.js";import"./Popper-BhyQZAOI.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-DBZPEKHW.js";import"./TypeLevelComponents-DyOJdcma.js";import"./ColorPicker-DpoWFquD.js";import"./ColorInput-OJNOpmEl.js";import"./check-small-BqSDQIle.js";import"./TextInput-KcEoSnZb.js";import"./types-DXdjelYI.js";import"./FormField-CvAYUUy_.js";import"./check-Ds6vsrAM.js";import"./Expandable-BmdNMBkn.js";import"./Avatar-DPGKLyOU.js";import"./chevron-up-CAo1sqci.js";import"./Dialog-CTA4b1ZL.js";import"./Popup-C1xc24XS.js";import"./x-B1faap_l.js";import"./usePopupTarget-DLirepRn.js";import"./useInitialFocus-l4dHLOTp.js";import"./useReturnFocus-Ce8rt86T.js";import"./useFocusRedirect-BfPvQxio.js";import"./Breadcrumbs-CV5yz05E.js";import"./useOverflowListItemMeasure-AbdZaWXR.js";import"./useListItemRegister-BNjl8V5I.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-BLWvfPH_.js";import"./OverflowTooltip-Db4lsUvA.js";import"./useListItemRovingFocus-I8uptQTG.js";import"./useListItemSelect-Ybyq-VUb.js";import"./chevron-right-small-Ng-H0z5q.js";import"./related-actions-BBat1SFr.js";import"./useOverflowListTarget-D2nj77FA.js";import"./Flex-Bn81VJu4.js";import"./Table-F09K5tzM.js";import"./arrow-right-small-BM2P7hno.js";import"./PrimaryButton-BLiZU0La.js";function i(o){const t={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",strong:"strong",...r(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(n,{title:"Hooks and Utilities/Bidirectionality"}),`
`,e.jsx(t.h1,{id:"bidirectionality",children:"Bidirectionality"}),`
`,e.jsxs(t.p,{children:[`Canvas Kit supports right-to-left (RTL) content direction. Set the direction once on
`,e.jsx(t.code,{children:"CanvasProvider"})," and style with logical properties, so the same markup works in both directions."]}),`
`,e.jsx(t.h2,{id:"installation",children:"Installation"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-sh",children:`yarn add @workday/canvas-kit-react
`})}),`
`,e.jsx(t.h2,{id:"styling",children:"Styling"}),`
`,e.jsxs(t.p,{children:[`Use
`,e.jsx(t.a,{href:"https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Logical_Properties",rel:"nofollow",children:"CSS logical properties"}),`
rather than physical ones: `,e.jsx(t.code,{children:"paddingInlineStart"})," instead of ",e.jsx(t.code,{children:"paddingLeft"}),", ",e.jsx(t.code,{children:"marginInlineEnd"}),` instead
of `,e.jsx(t.code,{children:"marginRight"}),`. The browser resolves them against the content direction, so no direction-specific
stylesheet is needed.`]}),`
`,e.jsxs(t.p,{children:[`Where a style has to differ by direction, such as mirroring a directional icon, use the
`,e.jsx(t.a,{href:"https://developer.mozilla.org/en-US/docs/Web/CSS/:dir",rel:"nofollow",children:e.jsx(t.code,{children:":dir()"})}),` pseudo-class rather than branching
in JavaScript.`]}),`
`,e.jsx(s,{code:m}),`
`,e.jsx(t.h2,{id:"keyboard-events",children:"Keyboard events"}),`
`,e.jsx(t.p,{children:`Logical properties cover styling, but they do not cover key handling. The right arrow key should
always move the cursor to the right of its current position. In a left-to-right language that means
"move to the next item"; in a right-to-left language it means "move to the previous one". So a
keyboard handler has to know the direction of the element it is on.`}),`
`,e.jsx(t.h3,{id:"iselementrtl",children:"isElementRTL"}),`
`,e.jsxs(t.p,{children:["Returns ",e.jsx(t.code,{children:"true"})," when an element has a content direction of ",e.jsx(t.code,{children:"rtl"}),`. It reads the computed style of the
element it is given, so it is meant for event handlers rather than render functions.`]}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-tsx",children:`import {isElementRTL} from '@workday/canvas-kit-react/common';

onKeyDown(event: React.KeyboardEvent) {
  const isRTL = isElementRTL(event.currentTarget);

  if (event.key === 'ArrowRight') {
    if (isRTL) {
      // Right arrow still moves to the right, but "right" is not "advance" in
      // RTL: the previous item is to the right of the current one.
      model.events.goToPrevious();
    } else {
      model.events.goToNext();
    }
  }
}
`})}),`
`,e.jsx("br",{}),`
`,e.jsxs(t.blockquote,{children:[`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Note:"})," ",e.jsx(t.code,{children:"useIsRTL"}),` is deprecated and will be removed in a future major version. Use
`,e.jsx(t.code,{children:"isElementRTL"}),", or the ",e.jsx(t.code,{children:":dir()"})," pseudo-class where the decision is a styling one."]}),`
`]})]})}function Pe(o={}){const{wrapper:t}={...r(),...o.components};return t?e.jsx(t,{...o,children:e.jsx(i,{...o})}):i(o)}export{Pe as default};
