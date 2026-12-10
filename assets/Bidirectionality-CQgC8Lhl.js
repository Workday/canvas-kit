import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as r}from"./index-3YbjYt95.js";import{ae as n}from"./index-ZN5ZXhN4.js";import{E as s}from"./union-Bua_Xulw.js";import"./index-IfJi-UCQ.js";import{R as m}from"./RTL-Dr6Iv3v6.js";import"./iframe-CBKxuRF6.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./sparkle-CvCkjYNC.js";import"./types-wqmYQQWa.js";import"./SystemIcon-DQ7Xa4GH.js";import"./Svg-BQvwG8v0.js";import"./px2rem-C0KbprIx.js";import"./components-CwyINMEP.js";import"./cs-CmRirKzJ.js";import"./StatusIndicator-DZhvn-R_.js";import"./Text-BzuFhB2k.js";import"./mergeStyles-BWaZJGGr.js";import"./Box-BhlE3vqR.js";import"./index-DWHOiqdi.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./useConstant-B_SD0x5s.js";import"./flex-DqUulE2S.js";import"./grid-Dx0yIQLt.js";import"./cornerShape-_riHsJCy.js";import"./index-C_4iH04t.js";import"./Card-L_cHaqpD.js";import"./document-Bmp3YBI-.js";import"./ExternalHyperlink-BpsrsDZb.js";import"./Hyperlink-CQJV6X3K.js";import"./external-link-ChL2h1Cn.js";import"./SecondaryButton-kAdHYKxu.js";import"./BaseButton-RuYUJNBx.js";import"./Button-DSEzIhkQ.js";import"./lerna-B_rvd-HG.js";import"./CanvasProvider-Co91CLf8.js";import"./index-B2Oi_uCO.js";import"./Tooltip-ADQF8gVd.js";import"./useTooltip-XSZgkdWw.js";import"./getTransformFromPlacement-DubsjXWs.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-B0fQWQwR.js";import"./Popper-gAZrwB4b.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-DwijCNyJ.js";import"./TypeLevelComponents-D94fc-91.js";import"./ColorPicker-Bfy5X5-M.js";import"./ColorInput-BJ-oKCFK.js";import"./check-small-BqSDQIle.js";import"./TextInput-I92n0shy.js";import"./types-DXdjelYI.js";import"./FormField-D2pec6j-.js";import"./check-Ds6vsrAM.js";import"./Expandable-D4B-Ru4w.js";import"./Avatar-DwiOwIRt.js";import"./chevron-up-CAo1sqci.js";import"./Dialog-DWV5r7aj.js";import"./Popup-BlAR47r6.js";import"./x-B1faap_l.js";import"./usePopupTarget-BVExnTOy.js";import"./useInitialFocus-690LP_Qh.js";import"./useReturnFocus-D0dLvevN.js";import"./useFocusRedirect-CH0H2QHN.js";import"./Breadcrumbs-dmviSOy2.js";import"./useOverflowListItemMeasure-mv7YSl01.js";import"./useListItemRegister-BGbyU1tp.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-DPRBVEIe.js";import"./OverflowTooltip-mduYYo1x.js";import"./useListItemRovingFocus-fl6HtLny.js";import"./useListItemSelect-DQGtE6Qe.js";import"./chevron-right-small-Ng-H0z5q.js";import"./related-actions-BBat1SFr.js";import"./useOverflowListTarget-B2rvx5pW.js";import"./Flex-a-khT2wO.js";import"./Table-DIJ7mWWY.js";import"./arrow-right-small-BM2P7hno.js";import"./PrimaryButton-CTJhBxa6.js";function i(o){const t={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",strong:"strong",...r(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(n,{title:"Hooks and Utilities/Bidirectionality"}),`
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
