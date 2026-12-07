import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as a}from"./index-3YbjYt95.js";import{ae as o}from"./index-Dba0sRsx.js";import"./index-IfJi-UCQ.js";import"./iframe-nZ7P_sKn.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";function t(s){const n={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...a(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{title:"Guides/Fonts"}),`
`,e.jsx(n.h1,{id:"fonts",children:"Fonts"}),`
`,e.jsxs(n.p,{children:[`Canvas Kit doesn't include fonts by default. Which font you need, and how to load it, depends on
whether your application has the `,e.jsx(n.a,{href:"#sana-sans",children:"Sana Canvas theme"})," (",e.jsx(n.code,{children:'data-theme="sana-canvas"'}),`)
enabled.`]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["If the Sana Canvas theme ",e.jsx(n.strong,{children:"is"})," enabled, use ",e.jsx(n.a,{href:"#sana-sans",children:"Sana Sans"}),"."]}),`
`,e.jsxs(n.li,{children:["If the Sana Canvas theme ",e.jsx(n.strong,{children:"is not"}),` enabled (the default/legacy Canvas theme), configure your app
to use `,e.jsx(n.a,{href:"#roboto",children:"Roboto"})," instead."]}),`
`]}),`
`,e.jsx(n.h2,{id:"sana-sans",children:"Sana Sans"}),`
`,e.jsxs(n.p,{children:[`Sana Sans should be applied whenever the
`,e.jsx(n.a,{href:"#using-sana-sans-with-the-sana-canvas-theme",children:"Sana Canvas theme"})," is enabled in your application."]}),`
`,e.jsx(n.h3,{id:"installation",children:"Installation"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-sh",children:`yarn add @workday/canvas-kit-react
`})}),`
`,e.jsx(n.h3,{id:"usage",children:"Usage"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"fonts"})," module, exported from ",e.jsx(n.code,{children:"@workday/canvas-kit-react"}),`, makes importing font files simple so
you know you're using the correct font in your environment. We use Sana Sans for most languages we
support at Workday.`]}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsx(n.p,{children:`Note: If your application environment already provides Sana Sans, you don't need to inject it as
in the example below. Otherwise, follow these steps to inject it.`}),`
`]}),`
`,e.jsxs(n.p,{children:["You can inject our CSS ",e.jsx(n.code,{children:"@font-face"})," styles into your application by using ",e.jsx(n.code,{children:"injectGlobal"}),`. We prefer
this approach over `,e.jsx(n.code,{children:"@emotion/react"}),"'s ",e.jsx(n.a,{href:"https://emotion.sh/docs/globals",rel:"nofollow",children:"Global"}),` component that
injects the styles at runtime.`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-ts",children:`import {fonts} from '@workday/canvas-kit-react/fonts';
import {injectGlobal} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

injectGlobal({
  ...fonts,
  'html, body': {
    fontFamily: system.fontFamily.default,
    margin: 0,
    minHeight: '100vh',
  },
});
`})}),`
`,e.jsx(n.h3,{id:"hosting-fonts",children:"Hosting Fonts"}),`
`,e.jsxs(n.p,{children:["We currently host Sana Sans on AWS S3, and the ",e.jsx(n.code,{children:"fonts"})," module includes ",e.jsx(n.code,{children:"@font-face"}),` rules to connect
the proper font files.`]}),`
`,e.jsx(n.h3,{id:"variable-fonts",children:"Variable Fonts"}),`
`,e.jsxs(n.p,{children:[`Sana Sans is a
`,e.jsx(n.a,{href:"https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Fonts/Variable_fonts",rel:"nofollow",children:"variable font"}),`. That
means instead of importing multiple static files, you can import a single, dynamic file that
supports multiple font weights and styles. It also provides more flexibility and customization than
traditional, static fonts. But you should be able to use it identically to how you've been using
other fonts.`]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Family"}),": Sana Sans VF"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Format"}),": WOFF2 variable font, with a TrueType fallback"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Weight range"}),": 100–700 (Regular through Bold)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Styles"}),": normal, italic"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Features"}),": tabular numerals (",e.jsx(n.code,{children:"tnum"}),`) enabled by default. See
`,e.jsx(n.a,{href:"#tabular-numerals",children:"Tabular Numerals"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Source"}),":",`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"https://design.workdaycdn.com/assets/fonts/Sana-Sans/SanaSansLCG05-Variable.woff2"})}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"https://design.workdaycdn.com/assets/fonts/Sana-Sans/SanaSansLCG05-Variable.ttf"})," (fallback)"]}),`
`]}),`
`]}),`
`]}),`
`,e.jsx(n.h3,{id:"tabular-numerals",children:"Tabular Numerals"}),`
`,e.jsxs(n.p,{children:["By default, Sana Sans uses proportional numerals, so digits have different widths. The ",e.jsx(n.code,{children:"fonts"}),`
module turns on tabular (fixed-width) numerals instead, so every digit is the same width. Numbers
then line up in tables, columns and stat displays, and counters don't shift as their values change.
Roboto already uses tabular numerals by default, so this matches the default Canvas theme.`]}),`
`,e.jsxs(n.p,{children:["This is set with the ",e.jsx(n.code,{children:'font-feature-settings: "tnum" 1'})," descriptor on the Sana Sans ",e.jsx(n.code,{children:"@font-face"}),`
rules. Because it's part of the font face, not an inherited CSS property, it applies everywhere Sana
Sans is used, including inside inputs, text areas, selects and buttons, without any extra CSS.`]}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Note:"})," If your application provides its own Sana Sans ",e.jsx(n.code,{children:"@font-face"}),` rules instead of using the
`,e.jsx(n.code,{children:"fonts"})," module, add ",e.jsx(n.code,{children:'font-feature-settings: "tnum" 1;'})," to them to get the same behavior."]}),`
`]}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"@font-face"})," ",e.jsx(n.code,{children:"font-feature-settings"}),` descriptor is supported in all current major browsers
(`,e.jsx(n.a,{href:"https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/font-feature-settings",rel:"nofollow",children:"Baseline 2025"}),`).
Older browsers ignore it and show the font's default proportional numerals.`]}),`
`,e.jsx(n.h4,{id:"overriding-tabular-numerals",children:"Overriding Tabular Numerals"}),`
`,e.jsxs(n.p,{children:[`Some text reads better with proportional numerals, such as numbers inside running body copy or large
display headings. To turn tabular numerals off for a specific element, set `,e.jsx(n.code,{children:"font-feature-settings"}),`
to `,e.jsx(n.code,{children:'"tnum" 0'}),". The ",e.jsx(n.code,{children:"font-feature-settings"})," property is applied after the ",e.jsx(n.code,{children:"@font-face"}),` descriptor, so
it takes precedence.`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import {Text} from '@workday/canvas-kit-react/text';

<Text cs={{fontFeatureSettings: '"tnum" 0'}}>Founded in 2005</Text>;
`})}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Note:"})," ",e.jsx(n.code,{children:"font-variant-numeric"})," does ",e.jsx(n.strong,{children:"not"})," turn tabular numerals off. ",e.jsx(n.code,{children:"normal"}),` only means no
additional numeric features are enabled, so the `,e.jsx(n.code,{children:"tnum"})," feature from the ",e.jsx(n.code,{children:"@font-face"}),` rule still
applies. `,e.jsx(n.code,{children:"proportional-nums"})," enables the ",e.jsx(n.code,{children:"pnum"})," feature but doesn't disable ",e.jsx(n.code,{children:"tnum"}),`, so digits stay
fixed-width. Use `,e.jsx(n.code,{children:'font-feature-settings: "tnum" 0'})," instead."]}),`
`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"font-feature-settings"}),` isn't additive: setting it on an element replaces any feature settings the
element would otherwise inherit. If you also use other OpenType features, list them together, for
example `,e.jsx(n.code,{children:`'"tnum" 0, "ss01" 1'`}),"."]}),`
`,e.jsx(n.p,{children:`To turn tabular numerals off throughout your application, set it globally. Form controls don't
inherit font properties by default, so include them in the selector:`}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-ts",children:`injectGlobal({
  ...fonts,
  'html, body': {
    fontFamily: system.fontFamily.default,
    margin: 0,
    minHeight: '100vh',
  },
  'html, body, input, button, select, textarea': {
    fontFeatureSettings: '"tnum" 0',
  },
});
`})}),`
`,e.jsx(n.h3,{id:"monospace-font",children:"Monospace Font"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"fonts"})," module also includes IBM Plex Mono, used for ",e.jsx(n.code,{children:"system.fontFamily.mono"}),` under the Sana
Canvas theme.`]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Family"}),": IBM Plex Mono"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Format"}),": WOFF2"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Weight"}),": 400 (Regular)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Styles"}),": normal"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Source"}),": ",e.jsx(n.code,{children:"https://design.workdaycdn.com/assets/fonts/IBM-Plex-Mono/IBMPlexMono-Regular.woff2"})]}),`
`]}),`
`,e.jsx(n.h3,{id:"using-sana-sans-with-the-sana-canvas-theme",children:"Using Sana Sans with the Sana Canvas Theme"}),`
`,e.jsxs(n.p,{children:["The Sana Canvas theme is enabled by setting ",e.jsx(n.code,{children:'data-theme="sana-canvas"'})," on ",e.jsx(n.code,{children:"<html>"}),` (or a scoped
ancestor element). This switches the `,e.jsx(n.code,{children:"--cnvs-sys-font-family-default"}),` token
(`,e.jsx(n.code,{children:"system.fontFamily.default"}),") to reference ",e.jsx(n.code,{children:"'Sana Sans VF'"}),` via the cascade in
`,e.jsx(n.code,{children:"@workday/canvas-tokens-web/css/sana/_variables.css"}),"."]}),`
`,e.jsxs(n.p,{children:["To use this theme, you also must import ",e.jsx(n.code,{children:"@workday/canvas-tokens-web/css/sana/_variables.css"}),` in
addition to the other token CSS files. See the
`,e.jsx(n.a,{href:"https://workday.github.io/canvas-kit/?path=/docs/guides-getting-started--docs",rel:"nofollow",children:"Getting Started guide"}),`
for a full tokens CSS file import example.`]}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Note:"})," This requires ",e.jsx(n.code,{children:"@workday/canvas-tokens-web"})," ",e.jsx(n.code,{children:"4.4.0"}),` or later. If you're on an older
version, upgrade `,e.jsx(n.code,{children:"@workday/canvas-tokens-web"})," first."]}),`
`]}),`
`,e.jsxs(n.p,{children:["Once the theme's font-family token and the loaded ",e.jsx(n.code,{children:"@font-face"}),` share the same family name, no
additional CSS override is required — import and use the `,e.jsx(n.code,{children:"fonts"}),` module exactly as described in
`,e.jsx(n.a,{href:"#usage",children:"Usage"})," above, and Sana Sans will render automatically wherever ",e.jsx(n.code,{children:'data-theme="sana-canvas"'}),`
is set.`]}),`
`,e.jsx(n.h2,{id:"roboto",children:"Roboto"}),`
`,e.jsxs(n.p,{children:[`If your application doesn't have the Sana Canvas theme enabled, install
`,e.jsx(n.a,{href:"https://github.com/Workday/canvas-kit/blob/master/modules/react-fonts/README.md",rel:"nofollow",children:e.jsx(n.code,{children:"@workday/canvas-kit-react-fonts"})}),`
to load Roboto instead. This module also includes Roboto Mono, used for `,e.jsx(n.code,{children:"system.fontFamily.mono"}),"."]}),`
`,e.jsx(n.h3,{id:"installation-1",children:"Installation"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-sh",children:`yarn add @workday/canvas-kit-react-fonts
`})}),`
`,e.jsx(n.h3,{id:"usage-1",children:"Usage"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-ts",children:`import {fonts} from '@workday/canvas-kit-react-fonts';
import {injectGlobal} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

injectGlobal({
  ...fonts,
  'html, body': {
    fontFamily: system.fontFamily.default,
    margin: 0,
    minHeight: '100vh',
  },
});
`})})]})}function j(s={}){const{wrapper:n}={...a(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(t,{...s})}):t(s)}export{j as default};
