import{j as t}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as r}from"./index-3YbjYt95.js";import{ae as n}from"./index-DDNpHSgo.js";import{E as s}from"./union-__KwQskw.js";import"./index-IfJi-UCQ.js";import{R as m}from"./RTL-Clvk5Jmi.js";import"./iframe-DPb-2n-i.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./sparkle-BslGVtot.js";import"./SystemIcon-ByCc98-g.js";import"./Svg-CJfJ6HfB.js";import"./px2rem-C0KbprIx.js";import"./components-B3vWszzV.js";import"./cs-Dd8HC6uL.js";import"./StatusIndicator-6yjDOyZ0.js";import"./Text-CndreLNL.js";import"./mergeStyles-CM7jwvOo.js";import"./Box-DcJw1WMC.js";import"./index-CjRKx2l9.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./useConstant-B_SD0x5s.js";import"./flex-BRSVrjeE.js";import"./grid-D0QC8MFa.js";import"./cornerShape-bQjISLlb.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./Card-DveVSS_X.js";import"./document-DzsVpWm5.js";import"./ExternalHyperlink-CX3UNgr-.js";import"./Hyperlink-DhkkOJwf.js";import"./external-link-CdxE1aOD.js";import"./SecondaryButton-CJEtXOOb.js";import"./BaseButton-B_vMsMag.js";import"./Button-Cphhqpdp.js";import"./gap-BWoDSg_j.js";import"./index-BOUtKXIx.js";import"./type-Ca0CdkFB.js";import"./lerna-BNwu13h0.js";import"./CanvasProvider-Bm5TVIq9.js";import"./palette-C5_1-fXM.js";import"./Tooltip-DoM63pz8.js";import"./useTooltip-CLC97ZjR.js";import"./getTransformFromPlacement-D0Gm-7Kz.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-C-OFmXbY.js";import"./Popper-CMK4Opjl.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-DHIsmJZ2.js";import"./depth-oIeCmrEF.js";import"./size-CZPPovtQ.js";import"./TypeLevelComponents-BVyF9T-V.js";import"./ColorPicker-iNuv00DU.js";import"./ColorInput-c_k6gvSB.js";import"./check-small-CBwIpb4a.js";import"./TextInput-ekF0EM3L.js";import"./types-DXdjelYI.js";import"./FormField-BRWdGMm6.js";import"./check-Db6gyT_Z.js";import"./Expandable-DQ-xGTjB.js";import"./Avatar-mFLHmWTo.js";import"./chevron-up-lwnM32Mx.js";import"./Dialog-CzIOvK8o.js";import"./Popup-CaHAplYf.js";import"./x-cwMen_uh.js";import"./usePopupTarget-Cd0mDkQK.js";import"./useInitialFocus-C-EaYkef.js";import"./useReturnFocus-9Byjua6U.js";import"./useFocusRedirect-B_qVyOxn.js";import"./Breadcrumbs-BroQ9LFp.js";import"./useOverflowListItemMeasure-D8yAzd0N.js";import"./useListItemRegister-CDXaShZp.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-BTm-puC6.js";import"./OverflowTooltip-CzquRaWB.js";import"./useListItemRovingFocus-OaEZvxWE.js";import"./useListItemSelect-sXLNEtQw.js";import"./chevron-right-small-A7v_1Sr1.js";import"./related-actions-BQSkzjZR.js";import"./useOverflowListTarget-B-s0ikuW.js";import"./Flex-CxY4zsFI.js";import"./Table-ChAPMd2N.js";import"./arrow-right-small-CwguqW8w.js";import"./PrimaryButton-BMeg0IEt.js";function i(o){const e={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",strong:"strong",...r(),...o.components};return t.jsxs(t.Fragment,{children:[t.jsx(n,{title:"Hooks and Utilities/Bidirectionality"}),`
`,t.jsx(e.h1,{id:"bidirectionality",children:"Bidirectionality"}),`
`,t.jsxs(e.p,{children:[`Canvas Kit supports right-to-left (RTL) content direction. Set the direction once on
`,t.jsx(e.code,{children:"CanvasProvider"})," and style with logical properties, so the same markup works in both directions."]}),`
`,t.jsx(e.h2,{id:"installation",children:"Installation"}),`
`,t.jsx(e.pre,{children:t.jsx(e.code,{className:"language-sh",children:`yarn add @workday/canvas-kit-react
`})}),`
`,t.jsx(e.h2,{id:"styling",children:"Styling"}),`
`,t.jsxs(e.p,{children:[`Use
`,t.jsx(e.a,{href:"https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Logical_Properties",rel:"nofollow",children:"CSS logical properties"}),`
rather than physical ones: `,t.jsx(e.code,{children:"paddingInlineStart"})," instead of ",t.jsx(e.code,{children:"paddingLeft"}),", ",t.jsx(e.code,{children:"marginInlineEnd"}),` instead
of `,t.jsx(e.code,{children:"marginRight"}),`. The browser resolves them against the content direction, so no direction-specific
stylesheet is needed.`]}),`
`,t.jsxs(e.p,{children:[`Where a style has to differ by direction, such as mirroring a directional icon, use the
`,t.jsx(e.a,{href:"https://developer.mozilla.org/en-US/docs/Web/CSS/:dir",rel:"nofollow",children:t.jsx(e.code,{children:":dir()"})}),` pseudo-class rather than branching
in JavaScript.`]}),`
`,t.jsx(s,{code:m}),`
`,t.jsx(e.h2,{id:"keyboard-events",children:"Keyboard events"}),`
`,t.jsx(e.p,{children:`Logical properties cover styling, but they do not cover key handling. The right arrow key should
always move the cursor to the right of its current position. In a left-to-right language that means
"move to the next item"; in a right-to-left language it means "move to the previous one". So a
keyboard handler has to know the direction of the element it is on.`}),`
`,t.jsx(e.h3,{id:"iselementrtl",children:"isElementRTL"}),`
`,t.jsxs(e.p,{children:["Returns ",t.jsx(e.code,{children:"true"})," when an element has a content direction of ",t.jsx(e.code,{children:"rtl"}),`. It reads the computed style of the
element it is given, so it is meant for event handlers rather than render functions.`]}),`
`,t.jsx(e.pre,{children:t.jsx(e.code,{className:"language-tsx",children:`import {isElementRTL} from '@workday/canvas-kit-react/common';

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
`,t.jsx("br",{}),`
`,t.jsxs(e.blockquote,{children:[`
`,t.jsxs(e.p,{children:[t.jsx(e.strong,{children:"Note:"})," ",t.jsx(e.code,{children:"useIsRTL"}),` is deprecated and will be removed in a future major version. Use
`,t.jsx(e.code,{children:"isElementRTL"}),", or the ",t.jsx(e.code,{children:":dir()"})," pseudo-class where the decision is a styling one."]}),`
`]})]})}function Ft(o={}){const{wrapper:e}={...r(),...o.components};return e?t.jsx(e,{...o,children:t.jsx(i,{...o})}):i(o)}export{Ft as default};
