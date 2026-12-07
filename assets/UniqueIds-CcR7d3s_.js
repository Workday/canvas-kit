import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as t}from"./index-3YbjYt95.js";import{ae as r}from"./index-DN7sUPdc.js";import"./index-IfJi-UCQ.js";import"./iframe-lswLbqVs.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";function i(s){const n={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...t(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Hooks and Utilities/Unique IDs"}),`
`,e.jsx(n.h1,{id:"unique-ids",children:"Unique IDs"}),`
`,e.jsx(n.p,{children:`Accessible markup needs IDs to connect elements to one another: a label to its field, a heading to
the region it names, a control to the element it describes. Those IDs have to be unique on the page
and stable across renders. Canvas Kit generates them for you.`}),`
`,e.jsx(n.h2,{id:"installation",children:"Installation"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-sh",children:`yarn add @workday/canvas-kit-react
`})}),`
`,e.jsx(n.h2,{id:"useuniqueid",children:"useUniqueId"}),`
`,e.jsxs(n.p,{children:["Generates a unique, HTML5-compliant ID that is stable across renders, and uses ",e.jsx(n.code,{children:"React.useId()"}),` where
it is available. It takes an optional ID: pass one in and it is returned unchanged, so a component
can accept an ID from a consumer and fall back to a generated one without branching.`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import {useUniqueId} from '@workday/canvas-kit-react/common';

// Pairing a heading with the table it names, where \`<caption>\` is not wanted
const tableHeadingId = useUniqueId();

<Heading id={tableHeadingId}>Pizza Toppings</Heading>
<Table aria-labelledby={tableHeadingId}>{/* table rows */}</Table>
`})}),`
`,e.jsx(n.p,{children:"Because it accepts an ID, it is safe to call unconditionally:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`const MyField = ({ id, ...elemProps }) => {
  // uses \`id\` when given, generates one when not
  const fieldId = useUniqueId(id);
  return <input id={fieldId} {...elemProps} />;
};
`})}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Note:"})," In React 18, ",e.jsx(n.code,{children:"useId()"})," generates IDs containing colons, such as ",e.jsx(n.code,{children:":r0:"}),`, which are not
valid in CSS selectors. `,e.jsx(n.code,{children:"useUniqueId"})," rewrites them with guillemets, ",e.jsx(n.code,{children:"«r0»"}),`, matching the format
React is moving to.`]}),`
`]}),`
`,e.jsx(n.h2,{id:"generateuniqueid",children:"generateUniqueId"}),`
`,e.jsxs(n.p,{children:["Returns a new ID string each time it is called. It is the generator behind ",e.jsx(n.code,{children:"useUniqueId"}),`, exported
for the cases where an ID is needed outside a render, where hook rules do not apply.`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { generateUniqueId } from "@workday/canvas-kit-react/common";

const id = generateUniqueId();
`})}),`
`,e.jsx(n.p,{children:`Each ID is a four-character random seed followed by an incrementing Base 36 counter. The seed is
unique per copy of the package, so two versions of Canvas Kit on one page will not collide.`}),`
`,e.jsxs(n.p,{children:["Prefer ",e.jsx(n.code,{children:"useUniqueId"})," inside components: ",e.jsx(n.code,{children:"generateUniqueId"})," is not stable across renders."]}),`
`,e.jsx(n.h2,{id:"setuniqueseed",children:"setUniqueSeed"}),`
`,e.jsx(n.p,{children:"Replaces the random seed with one of your choosing. Two uses:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Snapshot tests"}),", so the IDs in a snapshot are the same on every run."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Server-side rendering"}),`, so IDs generated on the server match the ones generated on the client
during hydration. The seed is only half of it: IDs are the seed plus an incrementing counter, so
the two sides must also start from the same count and generate in the same order. Prefer
`,e.jsx(n.code,{children:"useUniqueId"})," inside components, which uses ",e.jsx(n.code,{children:"React.useId()"}),` where it is available and does not
depend on either.`]}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { setUniqueSeed } from "@workday/canvas-kit-react/common";

// from a script tag written by the server
setUniqueSeed(window.__ID_SEED);
`})}),`
`,e.jsx(n.h2,{id:"resetuniqueidcount",children:"resetUniqueIdCount"}),`
`,e.jsxs(n.p,{children:["Resets the counter to zero. Intended for tests, in a ",e.jsx(n.code,{children:"beforeEach"}),", alongside ",e.jsx(n.code,{children:"setUniqueSeed"}),"."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { setUniqueSeed, resetUniqueIdCount } from "@workday/canvas-kit-react/common";

beforeEach(() => {
  setUniqueSeed("a"); // a static seed
  resetUniqueIdCount(); // reset the counter before every test
});
`})}),`
`,e.jsxs(n.p,{children:["See ",e.jsx(n.a,{href:"https://workday.github.io/canvas-kit/?path=/docs/guides-testing--docs",rel:"nofollow",children:"Guides / Testing"}),` for
how this fits into a test setup, and
`,e.jsx(n.a,{href:"https://workday.github.io/canvas-kit/?path=/docs/guides-accessibility-overview--docs",rel:"nofollow",children:"Guides / Accessibility / Overview"}),`
for where generated IDs are needed.`]}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Note:"})," ",e.jsx(n.code,{children:"uniqueId"}),` is deprecated and will be removed in a future major version. Use
`,e.jsx(n.code,{children:"useUniqueId"})," instead."]}),`
`]})]})}function g(s={}){const{wrapper:n}={...t(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(i,{...s})}):i(s)}export{g as default};
