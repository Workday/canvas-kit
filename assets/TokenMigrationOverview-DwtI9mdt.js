import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as r}from"./index-3YbjYt95.js";import{ae as o}from"./index-CIlhpcLl.js";import{S as a}from"./union-vKlaw9nM.js";import"./index-IfJi-UCQ.js";import{S as t}from"./index-BV9Xs85z.js";import"./iframe-BOCtGDqT.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./sparkle-CwFsv9I2.js";import"./SystemIcon-BMoVjns7.js";import"./Svg-Cy_YpL17.js";import"./px2rem-C0KbprIx.js";import"./components-RKAKTu-n.js";import"./cs-Dd8HC6uL.js";import"./StatusIndicator-A9f2uiwv.js";import"./Text-CMBdxoI4.js";import"./mergeStyles-BnWWTFNq.js";import"./Box-BCoC-v30.js";import"./index-J-LHz1mZ.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./useConstant-B_SD0x5s.js";import"./flex-DqxAu2BL.js";import"./grid-BOUhpstp.js";import"./cornerShape-EDRPZOzF.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./Card-CfJjQrDN.js";import"./document-vu0DEHRt.js";import"./ExternalHyperlink-VAuVad3T.js";import"./Hyperlink-DZTnwF5f.js";import"./external-link-BxWb1Wsv.js";import"./SecondaryButton-CX0OggPO.js";import"./BaseButton-Dd1qvSQB.js";import"./Button-CYVjs8LF.js";import"./gap-BWoDSg_j.js";import"./index-BOUtKXIx.js";import"./type-Ca0CdkFB.js";import"./lerna-BHfrh048.js";import"./CanvasProvider-c2BPZ9qm.js";import"./palette-C5_1-fXM.js";import"./Tooltip-Dv-2SiJO.js";import"./useTooltip-DKDD0uGM.js";import"./getTransformFromPlacement-BCTotoVu.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-iIa1eIpa.js";import"./Popper-BqYJjvcq.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-Cs1n3Wv1.js";import"./depth-oIeCmrEF.js";import"./size-CZPPovtQ.js";import"./TypeLevelComponents-p2R3NjUG.js";import"./ColorPicker-Cstq9z3E.js";import"./ColorInput-dcKC727D.js";import"./check-small-b-mK6DdX.js";import"./TextInput-C4MA9TIv.js";import"./types-DXdjelYI.js";import"./FormField-BQ4Z2W2J.js";import"./check-Cl2_T5pt.js";import"./Expandable-BCI5-4e7.js";import"./Avatar-DnrhVcDh.js";import"./chevron-up-DSCn7Ga-.js";import"./Dialog-Du072PSw.js";import"./Popup-D6HAq0au.js";import"./x-DZMR_id7.js";import"./usePopupTarget-nA7R1HZy.js";import"./useInitialFocus-DZ_oxjeU.js";import"./useReturnFocus-CjpqtScl.js";import"./useFocusRedirect-D-Ei1gg_.js";import"./Breadcrumbs-BTS1r9E7.js";import"./useOverflowListItemMeasure-DRpG-PxZ.js";import"./useListItemRegister-B8I2ZRXX.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-YgjysiRx.js";import"./OverflowTooltip-D9W3UZ0y.js";import"./useListItemRovingFocus-Cfi2Nstv.js";import"./useListItemSelect-GWXeP4tt.js";import"./chevron-right-small-iNJ6SysK.js";import"./related-actions-B-wI4WYN.js";import"./useOverflowListTarget-B9d1VDUZ.js";import"./Flex-ZENNooha.js";import"./Table-Bptw7-MZ.js";import"./InformationHighlight-BW70H63h.js";import"./exclamation-circle-n06gTl_w.js";import"./exclamation-triangle-C5PwkUm0.js";import"./info-xg86xvGp.js";import"./layers-Df7BC98m.js";function s(n){const i={code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...r(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{title:"Guides/Tokens Migration/Overview"}),`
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
