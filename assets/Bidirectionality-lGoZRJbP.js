import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as r}from"./index-3YbjYt95.js";import{ae as n}from"./index-Dba0sRsx.js";import{E as s}from"./union-Dqraecb_.js";import"./index-IfJi-UCQ.js";import{R as m}from"./RTL-D0BeyMQg.js";import"./iframe-nZ7P_sKn.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./sparkle-CvCkjYNC.js";import"./types-wqmYQQWa.js";import"./SystemIcon-B4g5hjQB.js";import"./Svg-B20tYDP9.js";import"./px2rem-C0KbprIx.js";import"./components-BR4N-qfR.js";import"./cs-CmRirKzJ.js";import"./StatusIndicator-Z1oJdK_Z.js";import"./Text-x3w3-OGa.js";import"./mergeStyles-Dh8lvIOW.js";import"./Box-Cz5ONYpM.js";import"./index-DX07rvw8.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./useConstant-B_SD0x5s.js";import"./flex-Dd8h2nKU.js";import"./grid-DW08JWZp.js";import"./cornerShape-DHNkCc8i.js";import"./index-C_4iH04t.js";import"./Card-ByfCQxBS.js";import"./document-Bmp3YBI-.js";import"./ExternalHyperlink-B8VrJYex.js";import"./Hyperlink-izuAB8aB.js";import"./external-link-ChL2h1Cn.js";import"./SecondaryButton-DUk_6Ezc.js";import"./BaseButton-D8l_paKT.js";import"./Button-6lTF9p6Z.js";import"./lerna-C55pO7uj.js";import"./CanvasProvider-CH6XHlG3.js";import"./index-B2Oi_uCO.js";import"./Tooltip-BurqZrb2.js";import"./useTooltip-BlSx-DzU.js";import"./getTransformFromPlacement-Bv7lLRof.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-DTo0wg-2.js";import"./Popper-D7LRaekc.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-Doo-NFx5.js";import"./TypeLevelComponents-BzeIF4h0.js";import"./ColorPicker-oZSATfPH.js";import"./ColorInput-BKZlo6Zf.js";import"./check-small-BqSDQIle.js";import"./TextInput-ChynAcOi.js";import"./types-DXdjelYI.js";import"./FormField-DBzwKA43.js";import"./check-Ds6vsrAM.js";import"./Expandable-CxYlhOhH.js";import"./Avatar-C9bV3T0Y.js";import"./chevron-up-CAo1sqci.js";import"./Dialog-WVRutgdn.js";import"./Popup-ZdEk8yzA.js";import"./x-B1faap_l.js";import"./usePopupTarget-jFe3_USZ.js";import"./useInitialFocus-Cv7MZHiJ.js";import"./useReturnFocus-CLW3QuxK.js";import"./useFocusRedirect-CAmauhXN.js";import"./Breadcrumbs-B_gz7QVe.js";import"./useOverflowListItemMeasure-C78ukYTa.js";import"./useListItemRegister-VTg2LdRi.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-BPTv59MJ.js";import"./OverflowTooltip-D5feMWoL.js";import"./useListItemRovingFocus-cymOMtWK.js";import"./useListItemSelect-B6tAUMp0.js";import"./chevron-right-small-Ng-H0z5q.js";import"./related-actions-BBat1SFr.js";import"./useOverflowListTarget-D-DL_BEh.js";import"./Flex-DshVXvJL.js";import"./Table-C3de2RVL.js";import"./arrow-right-small-BM2P7hno.js";import"./PrimaryButton-DImlU11_.js";function i(o){const t={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",strong:"strong",...r(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(n,{title:"Hooks and Utilities/Bidirectionality"}),`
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
