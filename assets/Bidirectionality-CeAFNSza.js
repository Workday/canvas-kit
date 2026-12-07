import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as r}from"./index-3YbjYt95.js";import{ae as n}from"./index-DN7sUPdc.js";import{E as s}from"./union-516MmxwH.js";import"./index-IfJi-UCQ.js";import{R as m}from"./RTL-DbQ0rp3L.js";import"./iframe-lswLbqVs.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./sparkle-CvCkjYNC.js";import"./types-wqmYQQWa.js";import"./SystemIcon-DDeOvfId.js";import"./Svg-DI2HmC6o.js";import"./px2rem-C0KbprIx.js";import"./components-nOyv3270.js";import"./cs-CmRirKzJ.js";import"./StatusIndicator-94SD5YfX.js";import"./Text-CgdZGook.js";import"./mergeStyles-BkVe4pjl.js";import"./Box-DjYC49er.js";import"./index-DX07rvw8.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./useConstant-B_SD0x5s.js";import"./flex-Cuz260cd.js";import"./grid-BRvOJudv.js";import"./cornerShape-0B65xCwX.js";import"./index-C_4iH04t.js";import"./Card-D_mI1cNw.js";import"./document-Bmp3YBI-.js";import"./ExternalHyperlink-CeH7YS7T.js";import"./Hyperlink-LIvYMhL6.js";import"./external-link-ChL2h1Cn.js";import"./SecondaryButton-DHjbdpoZ.js";import"./BaseButton-BZR-PzK7.js";import"./Button-oF-qgiso.js";import"./lerna-C2-zBdT5.js";import"./CanvasProvider-D13aAXd2.js";import"./index-B2Oi_uCO.js";import"./Tooltip-BXjnnh68.js";import"./useTooltip-lnxUTfQD.js";import"./getTransformFromPlacement-C1dao2sN.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-6dX7nYYY.js";import"./Popper-2Wa9be-J.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-HSLTuQvI.js";import"./TypeLevelComponents-Dqs-2E_q.js";import"./ColorPicker-znav7D-t.js";import"./ColorInput-PjYTeFhy.js";import"./check-small-BqSDQIle.js";import"./TextInput-CQ_bVEoo.js";import"./types-DXdjelYI.js";import"./FormField-Dthzkhtb.js";import"./check-Ds6vsrAM.js";import"./Expandable-C0bf2ZfO.js";import"./Avatar-gOpuE0vc.js";import"./chevron-up-CAo1sqci.js";import"./Dialog-Cq6rVfAE.js";import"./Popup-CosK2F0q.js";import"./x-B1faap_l.js";import"./usePopupTarget-Chry7B_2.js";import"./useInitialFocus-BQh-SjBq.js";import"./useReturnFocus-CS7UGOqM.js";import"./useFocusRedirect-DmVG_2Wt.js";import"./Breadcrumbs-BP-0QRnW.js";import"./useOverflowListItemMeasure-Ce7kYciL.js";import"./useListItemRegister-ClvSKS70.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-c8D6-MnS.js";import"./OverflowTooltip-U07DNaNq.js";import"./useListItemRovingFocus-DCpENUfF.js";import"./useListItemSelect-DuqySeYP.js";import"./chevron-right-small-Ng-H0z5q.js";import"./related-actions-BBat1SFr.js";import"./useOverflowListTarget-NStVSaTM.js";import"./Flex-CDu4dO4L.js";import"./Table-DqeOvnrO.js";import"./arrow-right-small-BM2P7hno.js";import"./PrimaryButton-Cm1iit55.js";function i(o){const t={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",strong:"strong",...r(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(n,{title:"Hooks and Utilities/Bidirectionality"}),`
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
