import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as r}from"./index-3YbjYt95.js";import{ae as n}from"./index-BvR8p7e5.js";import{E as s}from"./union-DcjjJesQ.js";import"./index-IfJi-UCQ.js";import{R as m}from"./RTL-sVXU1v-r.js";import"./iframe-yXqDIQF6.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./sparkle-CvCkjYNC.js";import"./types-wqmYQQWa.js";import"./SystemIcon-D5paUfBV.js";import"./Svg-C4Tbw49B.js";import"./px2rem-C0KbprIx.js";import"./components-C61UMEH2.js";import"./cs-CmRirKzJ.js";import"./StatusIndicator-O-Or9nYs.js";import"./Text-Cv5zJ1ug.js";import"./mergeStyles-BoaqIGkq.js";import"./Box-H8y6Vrzr.js";import"./index-DWHOiqdi.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./useConstant-B_SD0x5s.js";import"./flex-nruk9l1k.js";import"./grid-B6Ftsb3o.js";import"./cornerShape-Bp4NXfBJ.js";import"./index-C_4iH04t.js";import"./Card-BcwFssRU.js";import"./document-Bmp3YBI-.js";import"./ExternalHyperlink-CD4JAlWp.js";import"./Hyperlink-9DkiHbqe.js";import"./external-link-ChL2h1Cn.js";import"./SecondaryButton-DvqBAk9x.js";import"./BaseButton-Dxckvkqk.js";import"./Button-W3LMhfPs.js";import"./lerna-DMOw4vEa.js";import"./CanvasProvider-rvn7p9-w.js";import"./index-B2Oi_uCO.js";import"./Tooltip-CDqYj61D.js";import"./useTooltip-By63rvbU.js";import"./getTransformFromPlacement-uREiad8W.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-9MRTTz9r.js";import"./Popper-BnETyjR6.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-C_zxXzEV.js";import"./TypeLevelComponents-BxfF_LRj.js";import"./ColorPicker-BJ397PHI.js";import"./ColorInput-BptCPrZ1.js";import"./check-small-BqSDQIle.js";import"./TextInput-0ceX9Ao9.js";import"./types-DXdjelYI.js";import"./FormField-hcLqlCU4.js";import"./check-Ds6vsrAM.js";import"./Expandable-DoRJZZa1.js";import"./Avatar-rdpg96AS.js";import"./chevron-up-CAo1sqci.js";import"./Dialog-BM_vUPqV.js";import"./Popup--00Gpf0p.js";import"./x-B1faap_l.js";import"./usePopupTarget-BNgHQXkm.js";import"./useInitialFocus-BrQCNi_v.js";import"./useReturnFocus-CPsM2j8o.js";import"./useFocusRedirect-D6cyWn4O.js";import"./Breadcrumbs-BEMZfwRX.js";import"./useOverflowListItemMeasure-C-QLFIWX.js";import"./useListItemRegister-DcM9Uxhw.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-CKqd6-X6.js";import"./OverflowTooltip-CPw9JTbh.js";import"./useListItemRovingFocus-ByEYNtn_.js";import"./useListItemSelect-Dt0P-7Oo.js";import"./chevron-right-small-Ng-H0z5q.js";import"./related-actions-BBat1SFr.js";import"./useOverflowListTarget-B7iEkSEH.js";import"./Flex-aUTGJfW-.js";import"./Table-D9NZ7qKW.js";import"./arrow-right-small-BM2P7hno.js";import"./PrimaryButton-DjAhfezq.js";function i(o){const t={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",strong:"strong",...r(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(n,{title:"Hooks and Utilities/Bidirectionality"}),`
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
