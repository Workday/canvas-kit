import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as r}from"./index-3YbjYt95.js";import{ae as o}from"./index-CRgWXPRG.js";import{S as a}from"./union-B9vLt3Os.js";import"./index-IfJi-UCQ.js";import{S as t}from"./index-CyHVcuNd.js";import"./iframe-DUO4iMax.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./sparkle-DzKYi-wj.js";import"./SystemIcon-CeSkm7XN.js";import"./Svg-C4oDspiZ.js";import"./px2rem-C0KbprIx.js";import"./components-DVWFiYX9.js";import"./cs-Dd8HC6uL.js";import"./StatusIndicator-CSPRyOmO.js";import"./Text-BexWHLUP.js";import"./mergeStyles-5gv1PMUZ.js";import"./Box-B_4akQ8l.js";import"./index-J-LHz1mZ.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./useConstant-B_SD0x5s.js";import"./flex-CpiPB0UP.js";import"./grid-BuW9frld.js";import"./cornerShape-CzQELUvv.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./Card-AJl-J00L.js";import"./document-85MnXE68.js";import"./ExternalHyperlink-BUOBug7q.js";import"./Hyperlink-xD9jYSx0.js";import"./external-link-RP6DnnPr.js";import"./SecondaryButton-BIk1HXBl.js";import"./BaseButton-Dfy8SrRU.js";import"./Button-DMyY4YCV.js";import"./gap-BWoDSg_j.js";import"./index-BOUtKXIx.js";import"./type-Ca0CdkFB.js";import"./lerna-BpwoW4Wb.js";import"./CanvasProvider-i7ssEfjV.js";import"./palette-Cq_qhp9M.js";import"./Tooltip-DmexsGXa.js";import"./useTooltip-zhalwtHX.js";import"./getTransformFromPlacement-CzfDbuzk.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-D25Ictg_.js";import"./Popper-BzLEch7y.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-B0Upbchh.js";import"./depth-oIeCmrEF.js";import"./size-CZPPovtQ.js";import"./TypeLevelComponents-C_IBWpdz.js";import"./ColorPicker-CC-f8dbR.js";import"./ColorInput-fm4JYomL.js";import"./check-small-YIrSwh7-.js";import"./TextInput-He-IDpyR.js";import"./types-DXdjelYI.js";import"./FormField-D73y_2wK.js";import"./check-QC8iFsXl.js";import"./Expandable-ccCMrtnd.js";import"./Avatar-EFf_Td65.js";import"./chevron-up-D5huR867.js";import"./Dialog-CDl6GjEo.js";import"./Popup-DkwMWAA6.js";import"./x-BAlC490v.js";import"./usePopupTarget-DiJRwjX0.js";import"./useInitialFocus-PlafpKxa.js";import"./useReturnFocus-BZ3R4l7G.js";import"./useFocusRedirect-8qwPTg7c.js";import"./Breadcrumbs-Csu_2eWG.js";import"./useOverflowListItemMeasure-VFJkMXB8.js";import"./useListItemRegister-wYhRpv_B.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-USVM6ioV.js";import"./OverflowTooltip-Dz1SQqm3.js";import"./useListItemRovingFocus-_TtBRh9w.js";import"./useListItemSelect-BnE9OdlE.js";import"./chevron-right-small-DVXOOI1w.js";import"./related-actions-DbnefmNn.js";import"./useOverflowListTarget-A3daWTi3.js";import"./Flex-DpILbR6V.js";import"./Table-oznS6YNn.js";import"./InformationHighlight-6w47BJnA.js";import"./exclamation-circle-BXIhtNIh.js";import"./exclamation-triangle-Ip2GmJG6.js";import"./info-4j0iI4r7.js";import"./layers-FpSG4MWR.js";function s(n){const i={code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...r(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{title:"Guides/Tokens Migration/Overview"}),`
`,e.jsxs(i.h1,{id:"canvas-kit-token-migration-guide-moving-to-workdaycanvas-tokens-web400",children:["Canvas Kit Token Migration Guide: Moving to ",e.jsx(i.code,{children:"@workday/canvas-tokens-web@4.0.0"})]}),`
`,e.jsxs(i.p,{children:[`Canvas Kit v10+ introduces a new token system that replaces the old JavaScript-based tokens from
`,e.jsx(i.code,{children:"@workday/canvas-kit-react/tokens"})," with CSS variables from ",e.jsx(i.code,{children:"@workday/canvas-tokens-web"}),`. Canvas Kit
is using tokens from `,e.jsx(i.code,{children:"@workday/canvas-tokens-web"}),` v4 that introduced significant updates to align
with our Design Refresh, providing enhanced scalability, better product support, and a more
comprehensive token system. This release focuses on improving the color system with extended alpha
scales, updating brand tokens to use numerical naming conventions, and introducing new surface,
focus, accent, and semantic tokens.`]}),`
`,e.jsx(i.h2,{id:"why-migrate",children:"Why Migrate?"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsxs(i.li,{children:[e.jsx(i.strong,{children:"Better Performance"}),": CSS variables eliminate the runtime cost of Emotion's dynamic styling"]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.strong,{children:"Enhanced Theming"}),": System and brand tokens provide semantic, themeable values"]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.strong,{children:"Cross-Platform Consistency"}),`: Single source of truth for design tokens across web, iOS, and
Android`]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.strong,{children:"Future-Proofing"}),": Aligns with modern CSS capabilities and Canvas Kit's long-term direction"]}),`
`]}),`
`,e.jsxs(i.h2,{id:"llm-assisted-migration-",children:["LLM Assisted Migration ",e.jsx(a,{type:"ai"})]}),`
`,e.jsx(t,{title:"Note: Looking for an easier path to migrate?",description:"We recommend using the Canvas Kit MCP",link:"/?path=/docs/ai-for-llms-mcp-docs--docs",linkText:"Learn more about the Canvas Kit MCP"}),`
`,e.jsx(i.h2,{id:"core-principles",children:"Core Principles"}),`
`,e.jsx(i.h3,{id:"token-hierarchy",children:"Token Hierarchy"}),`
`,e.jsx(i.p,{children:"The new token system is organized into three categories:"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsxs(i.li,{children:[e.jsx(i.strong,{children:"Base Tokens"}),": Fundamental values (colors, measurements) - use sparingly"]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.strong,{children:"System Tokens"}),": Semantic, themeable values - ",e.jsx(i.strong,{children:"use these in most cases"})]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.strong,{children:"Brand Tokens"}),": Tenant/brand-specific customization values"]}),`
`]}),`
`,e.jsx(i.h3,{id:"css-variables-requirement",children:"CSS Variables Requirement"}),`
`,e.jsxs(i.p,{children:["Unlike the old JavaScript tokens, the new tokens are CSS variables that must be wrapped in ",e.jsx(i.code,{children:"var()"}),`
for the browser to understand them.`]}),`
`,e.jsxs(i.p,{children:[e.jsx(i.strong,{children:"The Fundamental Change"}),": Raw (hex, px, etc) values → CSS variables wrapped in ",e.jsx(i.code,{children:"var()"})]}),`
`,e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-javascript",children:`// Old approach - Raw values
import {space} from '@workday/canvas-kit-react/tokens';
// padding: '1rem'
const styles = {padding: space.s};

// New approach - Using cssVar utility (recommended) and fallback
import {cssVar} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';
// padding: 'var(--cnvs-sys-padding-md, 1rem)'
const styles = {padding: cssVar(system.padding.md, '1rem')};
`})}),`
`,e.jsx(i.h3,{id:"styling-utilities",children:"Styling Utilities"}),`
`,e.jsxs(i.p,{children:["Canvas Kit provides styling utilities such as ",e.jsx(i.code,{children:"createStyles"}),", ",e.jsx(i.code,{children:"createStencil"}),", ",e.jsx(i.code,{children:"cssVar"}),`, and calc
functions to handle CSS variable syntax automatically.`]}),`
`,e.jsx(t,{title:"Why use styling utilities?",description:"Styling utilities automatically wrap tokens in <code>var()</code> and provide fallbacks for better browser support. They also ensure consistent token usage across your components.",link:"/?path=/docs/styling-getting-started-overview--docs",linkText:"Learn more about styling utilities"}),`
`,e.jsx(i.h2,{id:"best-practices",children:"Best Practices"}),`
`,e.jsx("br",{}),`
`,e.jsx(i.h3,{id:"prefer-system-tokens",children:"Prefer System Tokens"}),`
`,e.jsx(i.p,{children:"Use system tokens over base tokens whenever possible for better theming support:"}),`
`,e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-javascript",children:`// Good - Semantic and themeable
backgroundColor: system.color.surface.default;

// Avoid - Hard-coded base value
backgroundColor: base.neutral0;
`})}),`
`,e.jsx(i.h3,{id:"use-complete-type-levels",children:"Use Complete Type Levels"}),`
`,e.jsx(i.p,{children:"Instead of mixing individual type properties, use complete type level tokens:"}),`
`,e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-javascript",children:`// Good - Consistent type styling
...system.type.body.md

// Avoid - Mixing individual properties
fontSize: system.fontSize.body.md,
fontWeight: system.fontWeight.regular,
lineHeight: '1.5'
`})}),`
`,e.jsx(i.h3,{id:"leverage-styling-utilities",children:"Leverage Styling Utilities"}),`
`,e.jsxs(i.p,{children:["Always use ",e.jsx(i.code,{children:"createStyles"})," and ",e.jsx(i.code,{children:"cssVar"})," for proper CSS variable handling:"]}),`
`,e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-javascript",children:`// Good - Proper CSS variable wrapping
const styles = createStyles({
  padding: system.padding.md,
});

// Avoid - Manual CSS variable handling
const styles = {
  padding: \`var(\${system.padding.md})\`,
};
`})}),`
`,e.jsx(i.h3,{id:"convert-pixel-values",children:"Convert Pixel Values"}),`
`,e.jsxs(i.p,{children:["Use ",e.jsx(i.code,{children:"px2rem"})," for pixel-based values to maintain consistency:"]}),`
`,e.jsx(i.pre,{children:e.jsx(i.code,{className:"language-javascript",children:`import {px2rem} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

const styles = createStyles({
  border: \`solid \${px2rem(1)}\`,
  borderColor: system.color.border.strong,
});
`})})]})}function qe(n={}){const{wrapper:i}={...r(),...n.components};return i?e.jsx(i,{...n,children:e.jsx(s,{...n})}):s(n)}export{qe as default};
