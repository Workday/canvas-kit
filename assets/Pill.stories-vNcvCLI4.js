import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as N}from"./index-3YbjYt95.js";import{ae as M}from"./index-CRgWXPRG.js";import{E as c,c as F}from"./union-B9vLt3Os.js";import{e as o}from"./index-IfJi-UCQ.js";import{a as d,c as U}from"./cs-Dd8HC6uL.js";import{P as i,p as r,a as h}from"./Pill-CSjq5wep.js";import{B as S}from"./TypeLevelComponents-C_IBWpdz.js";import{g as x}from"./gap-BWoDSg_j.js";import{c as l}from"./index-BOUtKXIx.js";import{T as u,a4 as a}from"./palette-Cq_qhp9M.js";import{s as p}from"./SystemIcon-CeSkm7XN.js";import{t as D}from"./test-avatar-CzmOzyKG.js";import"./iframe-DUO4iMax.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./sparkle-DzKYi-wj.js";import"./StatusIndicator-CSPRyOmO.js";import"./components-DVWFiYX9.js";import"./Text-BexWHLUP.js";import"./mergeStyles-5gv1PMUZ.js";import"./Box-B_4akQ8l.js";import"./index-J-LHz1mZ.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./useConstant-B_SD0x5s.js";import"./flex-CpiPB0UP.js";import"./grid-BuW9frld.js";import"./cornerShape-CzQELUvv.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./Card-AJl-J00L.js";import"./document-85MnXE68.js";import"./ExternalHyperlink-BUOBug7q.js";import"./Hyperlink-xD9jYSx0.js";import"./external-link-RP6DnnPr.js";import"./SecondaryButton-BIk1HXBl.js";import"./BaseButton-Dfy8SrRU.js";import"./Button-DMyY4YCV.js";import"./px2rem-C0KbprIx.js";import"./type-Ca0CdkFB.js";import"./lerna-BpwoW4Wb.js";import"./CanvasProvider-i7ssEfjV.js";import"./Tooltip-DmexsGXa.js";import"./useTooltip-zhalwtHX.js";import"./getTransformFromPlacement-CzfDbuzk.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useCloseOnEscape-D25Ictg_.js";import"./Popper-BzLEch7y.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-B0Upbchh.js";import"./depth-oIeCmrEF.js";import"./size-CZPPovtQ.js";import"./ColorPicker-CC-f8dbR.js";import"./ColorInput-fm4JYomL.js";import"./check-small-YIrSwh7-.js";import"./TextInput-He-IDpyR.js";import"./types-DXdjelYI.js";import"./FormField-D73y_2wK.js";import"./check-QC8iFsXl.js";import"./Expandable-ccCMrtnd.js";import"./Avatar-EFf_Td65.js";import"./chevron-up-D5huR867.js";import"./Dialog-CDl6GjEo.js";import"./Popup-DkwMWAA6.js";import"./x-BAlC490v.js";import"./usePopupTarget-DiJRwjX0.js";import"./useInitialFocus-PlafpKxa.js";import"./useReturnFocus-BZ3R4l7G.js";import"./useFocusRedirect-8qwPTg7c.js";import"./Breadcrumbs-Csu_2eWG.js";import"./useOverflowListItemMeasure-VFJkMXB8.js";import"./useListItemRegister-wYhRpv_B.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-USVM6ioV.js";import"./OverflowTooltip-Dz1SQqm3.js";import"./useListItemRovingFocus-_TtBRh9w.js";import"./useListItemSelect-BnE9OdlE.js";import"./chevron-right-small-DVXOOI1w.js";import"./related-actions-DbnefmNn.js";import"./useOverflowListTarget-A3daWTi3.js";import"./Flex-DpILbR6V.js";import"./Table-oznS6YNn.js";import"./plus-Qu8egett.js";import"./x-small-DpdwkvCb.js";import"./Svg-C4oDspiZ.js";const z=d({display:"flex",gap:x.sm}),I=()=>{const[s,n]=o.useState("");return e.jsxs("div",{children:[e.jsxs("div",{className:z,children:[e.jsxs(i,{onClick:()=>n("The first pill is clicked!"),children:[e.jsx(i.Icon,{"aria-label":"Add user"}),e.jsx(i.Label,{children:"Regina Skeltor"})]}),e.jsxs(i,{disabled:!0,children:[e.jsx(i.Icon,{"aria-label":"Add user"}),e.jsx(i.Label,{children:"Regina Skeltor"})]})]}),e.jsx(S,{size:"medium",children:s})]})};I.__RAW__=`import React from 'react';

import {Pill} from '@workday/canvas-kit-react/pill';
import {BodyText} from '@workday/canvas-kit-react/text';
import {createStyles} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

const flexStyles = createStyles({
  display: 'flex',
  gap: system.gap.sm,
});

export const Basic = () => {
  const [text, setText] = React.useState('');
  return (
    <div>
      <div className={flexStyles}>
        <Pill onClick={() => setText('The first pill is clicked!')}>
          <Pill.Icon aria-label="Add user" />
          <Pill.Label>Regina Skeltor</Pill.Label>
        </Pill>
        <Pill disabled>
          <Pill.Icon aria-label="Add user" />
          <Pill.Label>Regina Skeltor</Pill.Label>
        </Pill>
      </div>
      <BodyText size="medium">{text}</BodyText>
    </div>
  );
};
`;const q=U({base:{[r.vars.background]:u,[r.vars.border]:a,[r.vars.label]:l.fg.inverse,[p.vars.color]:l.fg.inverse,[h.vars.backgroundColor]:u,[h.vars.borderColor]:u,"&:hover, &.hover":{[r.vars.background]:a,[r.vars.label]:l.fg.inverse,[h.vars.backgroundColor]:a,[p.vars.color]:l.fg.inverse,[h.vars.borderColor]:a},"&:active, &.active":{[r.vars.background]:a,[r.vars.label]:l.fg.inverse,[p.vars.color]:l.fg.inverse,[h.vars.backgroundColor]:a},"&:focus, &.focus, &:focus-visible":{[r.vars.background]:a,[r.vars.label]:l.fg.inverse,[p.vars.color]:l.fg.inverse,[h.vars.backgroundColor]:a},"&:disabled, &.disabled":{[r.vars.background]:u,[r.vars.label]:l.fg.inverse,[p.vars.color]:l.fg.inverse}}}),C=()=>e.jsx("div",{children:e.jsxs(i,{cs:q(),children:[e.jsx(i.Icon,{"aria-label":"Add user"}),e.jsx(i.Label,{children:"Custom Pill Color"}),e.jsx(i.Count,{children:"10"})]})});C.__RAW__=`import {systemIconStencil} from '@workday/canvas-kit-react/icon';
import {Pill, pillCountStencil, pillStencil} from '@workday/canvas-kit-react/pill';
import {createStencil} from '@workday/canvas-kit-styling';
import {base, system} from '@workday/canvas-tokens-web';

const customPillStencil = createStencil({
  base: {
    [pillStencil.vars.background]: base.green600,
    [pillStencil.vars.border]: base.green800,
    [pillStencil.vars.label]: system.color.fg.inverse,
    [systemIconStencil.vars.color]: system.color.fg.inverse,
    [pillCountStencil.vars.backgroundColor]: base.green600,
    [pillCountStencil.vars.borderColor]: base.green600,

    '&:hover, &.hover': {
      [pillStencil.vars.background]: base.green800,
      [pillStencil.vars.label]: system.color.fg.inverse,
      [pillCountStencil.vars.backgroundColor]: base.green800,
      [systemIconStencil.vars.color]: system.color.fg.inverse,
      [pillCountStencil.vars.borderColor]: base.green800,
    },
    '&:active, &.active': {
      [pillStencil.vars.background]: base.green800,
      [pillStencil.vars.label]: system.color.fg.inverse,
      [systemIconStencil.vars.color]: system.color.fg.inverse,
      [pillCountStencil.vars.backgroundColor]: base.green800,
    },
    '&:focus, &.focus, &:focus-visible': {
      [pillStencil.vars.background]: base.green800,
      [pillStencil.vars.label]: system.color.fg.inverse,
      [systemIconStencil.vars.color]: system.color.fg.inverse,
      [pillCountStencil.vars.backgroundColor]: base.green800,
    },
    '&:disabled, &.disabled': {
      [pillStencil.vars.background]: base.green600,
      [pillStencil.vars.label]: system.color.fg.inverse,
      [systemIconStencil.vars.color]: system.color.fg.inverse,
    },
  },
});

export const CustomStyles = () => {
  return (
    <div>
      <Pill cs={customPillStencil()}>
        <Pill.Icon aria-label="Add user" />
        <Pill.Label>Custom Pill Color</Pill.Label>
        <Pill.Count>10</Pill.Count>
      </Pill>
    </div>
  );
};
`;const H=d({display:"flex",gap:x.sm}),A=()=>{const[s,n]=o.useState("");return e.jsxs("div",{children:[e.jsxs("div",{className:H,children:[e.jsxs(i,{onClick:()=>n("The first pill is clicked!"),children:[e.jsx(i.Avatar,{name:"Regina Skeltor",url:D}),e.jsx(i.Label,{children:"Regina Skeltor"})]}),e.jsxs(i,{disabled:!0,children:[e.jsx(i.Avatar,{name:"Regina Skeltor"}),e.jsx(i.Label,{children:"Regina Skeltor"})]})]}),e.jsx(S,{size:"medium",children:s})]})};A.__RAW__=`// @ts-ignore: Cannot find module error
import React from 'react';

import {Pill} from '@workday/canvas-kit-react/pill';
import {BodyText} from '@workday/canvas-kit-react/text';
import {createStyles} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

// @ts-ignore: Cannot find module error
import testAvatar from './test-avatar.png';

const flexStyles = createStyles({
  display: 'flex',
  gap: system.gap.sm,
});

export const WithAvatar = () => {
  const [text, setText] = React.useState('');
  return (
    <div>
      <div className={flexStyles}>
        <Pill onClick={() => setText('The first pill is clicked!')}>
          <Pill.Avatar name="Regina Skeltor" url={testAvatar} />
          <Pill.Label>Regina Skeltor</Pill.Label>
        </Pill>
        <Pill disabled>
          <Pill.Avatar name="Regina Skeltor" />
          <Pill.Label>Regina Skeltor</Pill.Label>
        </Pill>
      </div>
      <BodyText size="medium">{text}</BodyText>
    </div>
  );
};
`;const K=d({display:"flex",gap:x.sm}),L=()=>{const[s,n]=o.useState("");return e.jsxs("div",{children:[e.jsxs("div",{className:K,children:[e.jsxs(i,{onClick:()=>n("The first pill is clicked!"),children:["Shoes",e.jsx(i.Count,{children:"30"})]}),e.jsxs(i,{disabled:!0,children:["Shoes",e.jsx(i.Count,{children:"30"})]})]}),e.jsx(S,{size:"medium",children:s})]})};L.__RAW__=`import React from 'react';

import {Pill} from '@workday/canvas-kit-react/pill';
import {BodyText} from '@workday/canvas-kit-react/text';
import {createStyles} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

const flexStyles = createStyles({
  display: 'flex',
  gap: system.gap.sm,
});

export const WithCount = () => {
  const [text, setText] = React.useState('');
  return (
    <div>
      <div className={flexStyles}>
        <Pill onClick={() => setText('The first pill is clicked!')}>
          Shoes
          <Pill.Count>30</Pill.Count>
        </Pill>
        <Pill disabled>
          Shoes
          <Pill.Count>30</Pill.Count>
        </Pill>
      </div>
      <BodyText size="medium">{text}</BodyText>
    </div>
  );
};
`;const G=["Shoes","Pants","Dress Shoes","Color","Accessories","Luxury","Casual","Hats","Beanies","Glasses","Jewelry"],X=d({display:"flex",flexWrap:"wrap",gap:x.sm,listStyle:"none",margin:0,padding:0}),Y=d({margin:0,color:l.fg.default,"&:is(.focus, :focus, :focus-visible)":{outline:`2px solid ${l.brand.border.primary}`,outlineOffset:"2px"}}),B=()=>{const[s,n]=o.useState(G),w=o.useRef(new Map),O=o.useRef(null),m=o.useRef(null);o.useLayoutEffect(()=>{if(m.current===""){m.current=null,O.current?.focus();return}const t=m.current;t&&(m.current=null,w.current.get(t)?.focus())},[s]);const E=t=>{const j=s.indexOf(t),R=s.filter($=>$!==t);m.current=R[j]??R[j-1]??"",n(R)};return s.length===0?e.jsx("p",{ref:O,tabIndex:-1,className:Y,children:"No categories remaining."}):e.jsx("ul",{className:X,children:s.map(t=>e.jsx("li",{children:e.jsxs(i,{variant:"removable",children:[e.jsx(i.Label,{children:t}),e.jsx(i.IconButton,{ref:j=>{j?w.current.set(t,j):w.current.delete(t)},"aria-label":"Remove",onClick:()=>E(t)})]})},t))})};B.__RAW__=`import React from 'react';

import {Pill} from '@workday/canvas-kit-react/pill';
import {createStyles} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

const data = [
  'Shoes',
  'Pants',
  'Dress Shoes',
  'Color',
  'Accessories',
  'Luxury',
  'Casual',
  'Hats',
  'Beanies',
  'Glasses',
  'Jewelry',
];

const listStyles = createStyles({
  display: 'flex',
  flexWrap: 'wrap',
  gap: system.gap.sm,
  listStyle: 'none',
  margin: 0,
  padding: 0,
});

const emptyStateStyles = createStyles({
  margin: 0,
  color: system.color.fg.default,
  '&:is(.focus, :focus, :focus-visible)': {
    outline: \`2px solid \${system.color.brand.border.primary}\`,
    outlineOffset: '2px',
  },
});

export const WithList = () => {
  const [items, setItems] = React.useState(data);
  const buttonRefs = React.useRef(new Map<string, HTMLButtonElement>());
  const emptyStateRef = React.useRef<HTMLParagraphElement>(null);
  // A category id, or '' when the list is empty and focus should move to the empty state.
  const pendingFocus = React.useRef<string | null>(null);

  React.useLayoutEffect(() => {
    if (pendingFocus.current === '') {
      pendingFocus.current = null;
      emptyStateRef.current?.focus();
      return;
    }

    const category = pendingFocus.current;
    if (!category) {
      return;
    }
    pendingFocus.current = null;
    buttonRefs.current.get(category)?.focus();
  }, [items]);

  const removeItem = (category: string) => {
    const index = items.indexOf(category);
    const nextItems = items.filter(item => item !== category);
    pendingFocus.current = nextItems[index] ?? nextItems[index - 1] ?? '';
    setItems(nextItems);
  };

  if (items.length === 0) {
    return (
      <p ref={emptyStateRef} tabIndex={-1} className={emptyStateStyles}>
        No categories remaining.
      </p>
    );
  }

  return (
    <ul className={listStyles}>
      {items.map(cat => {
        return (
          <li key={cat}>
            <Pill variant="removable">
              <Pill.Label>{cat}</Pill.Label>
              <Pill.IconButton
                ref={element => {
                  if (element) {
                    buttonRefs.current.set(cat, element);
                  } else {
                    buttonRefs.current.delete(cat);
                  }
                }}
                aria-label="Remove"
                onClick={() => removeItem(cat)}
              />
            </Pill>
          </li>
        );
      })}
    </ul>
  );
};
`;const J=d({display:"flex",gap:x.sm}),T=()=>e.jsxs("div",{className:J,id:"read-only-list",children:[e.jsx(i,{variant:"readOnly",children:"Read-only"}),e.jsx(i,{variant:"readOnly",cs:{maxWidth:150},children:"Read-only but with super long text in case you want to read a paragraph in a Pill which we don't recommend"})]});T.__RAW__=`import {Pill} from '@workday/canvas-kit-react/pill';
import {createStyles} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

const flexStyles = createStyles({
  display: 'flex',
  gap: system.gap.sm,
});

export const WithReadOnly = () => (
  <div className={flexStyles} id="read-only-list">
    <Pill variant="readOnly">Read-only</Pill>
    <Pill variant="readOnly" cs={{maxWidth: 150}}>
      Read-only but with super long text in case you want to read a paragraph in a Pill which we
      don't recommend
    </Pill>
  </div>
);
`;const V=d({display:"flex",gap:x.sm}),W=()=>{const[s,n]=o.useState("");return e.jsxs("div",{children:[e.jsxs("div",{className:V,children:[e.jsxs(i,{variant:"removable",children:[e.jsx(i.Label,{children:"Pink Shirts"}),e.jsx(i.IconButton,{"aria-label":"Remove",onClick:()=>n("The first pill is clicked!")})]}),e.jsxs(i,{variant:"removable",children:[e.jsx(i.Avatar,{name:"Avatar",url:D}),e.jsx(i.Label,{children:"Carolyn Grimaldi"}),e.jsx(i.IconButton,{"aria-label":"Remove",onClick:()=>n("The second pill is clicked!")})]}),e.jsxs(i,{variant:"removable",disabled:!0,children:[e.jsx(i.Label,{children:"This is a category that should not exist because it is too long"}),e.jsx(i.IconButton,{"aria-label":"Remove"})]})]}),e.jsx(S,{size:"medium",children:s})]})};W.__RAW__=`import React from 'react';

import {Pill} from '@workday/canvas-kit-react/pill';
import {BodyText} from '@workday/canvas-kit-react/text';
import {createStyles} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

// @ts-ignore: Cannot find module error
import testAvatar from './test-avatar.png';

const flexStyles = createStyles({
  display: 'flex',
  gap: system.gap.sm,
});

export const WithRemovable = () => {
  const [text, setText] = React.useState('');
  return (
    <div>
      <div className={flexStyles}>
        <Pill variant="removable">
          <Pill.Label>Pink Shirts</Pill.Label>
          <Pill.IconButton
            aria-label="Remove"
            onClick={() => setText('The first pill is clicked!')}
          />
        </Pill>
        <Pill variant="removable">
          <Pill.Avatar name="Avatar" url={testAvatar} />
          <Pill.Label>Carolyn Grimaldi</Pill.Label>
          <Pill.IconButton
            aria-label="Remove"
            onClick={() => setText('The second pill is clicked!')}
          />
        </Pill>
        <Pill variant="removable" disabled>
          <Pill.Label>This is a category that should not exist because it is too long</Pill.Label>
          <Pill.IconButton aria-label="Remove" />
        </Pill>
      </div>
      <BodyText size="medium">{text}</BodyText>
    </div>
  );
};
`;function _(s){const n={a:"a",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...N(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(M,{of:Z}),`
`,e.jsx(n.h1,{id:"canvas-kit-pill",children:"Canvas Kit Pill"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"Pill"}),`s are static or interactive indicators that allow users to input, filter, or label
information.`]}),`
`,e.jsx(n.h2,{id:"installation",children:"Installation"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-sh",children:`yarn add @workday/canvas-kit-react
`})}),`
`,e.jsx(n.h2,{id:"usage",children:"Usage"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"Pill"}),`s are used to visually label objects on a page for quick recognition. They’re offered as both
static (read-only) and interactive elements. They allow users to filter a list or table, or label
information to help with scanning and organization.`]}),`
`,e.jsx(n.h3,{id:"basic-pills",children:"Basic Pills"}),`
`,e.jsx(n.p,{children:`By default a Pill is considered interactive. All leading elements (icons or avatars) are intended to
be descriptive, helping support the label. Do not rely on the leading element to indicate the
interaction behavior.`}),`
`,e.jsx(n.h4,{id:"icon",children:"Icon"}),`
`,e.jsxs(n.p,{children:["You can render an icon inside the ",e.jsx(n.code,{children:"Pill"})," with ",e.jsx(n.code,{children:"Pill.Icon"}),". It will render a ",e.jsx(n.code,{children:"plusIcon"}),` by default,
but it can be customized by providing an icon to the `,e.jsx(n.code,{children:"icon"})," prop. Because it uses ",e.jsx(n.code,{children:"SystemIcon"}),` under
the hood, you also have access to all `,e.jsx(n.code,{children:"SystemIconProps"}),". Provide an ",e.jsx(n.code,{children:"aria-label"})," on ",e.jsx(n.code,{children:"Pill.Icon"}),`.
That label is part of the button’s accessible name. See `,e.jsx(n.a,{href:"#accessibility",children:"Accessibility"}),"."]}),`
`,e.jsx(c,{code:I}),`
`,e.jsx(n.h4,{id:"avatar",children:"Avatar"}),`
`,e.jsxs(n.p,{children:["You can render an avatar image inside the ",e.jsx(n.code,{children:"Pill"})," with ",e.jsx(n.code,{children:"Pill.Avatar"}),`. It should appear before the
`,e.jsx(n.code,{children:"Pill"})," text. Because it uses ",e.jsx(n.code,{children:"Avatar"})," under the hood, you also have access to all ",e.jsx(n.code,{children:"AvatarProps"}),"."]}),`
`,e.jsx(c,{code:A}),`
`,e.jsx(n.h4,{id:"count",children:"Count"}),`
`,e.jsx(n.p,{children:`The count appears after the label. It is usually associated with the label. If you have a category,
the count will directly correlate to that category.`}),`
`,e.jsx(c,{code:L}),`
`,e.jsx(n.h3,{id:"read-only",children:"Read Only"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"readOnly"})," variant is a non-interactive element that is used to display information."]}),`
`,e.jsxs(n.p,{children:["You can define a read only ",e.jsx(n.code,{children:"Pill"})," by providing a ",e.jsx(n.code,{children:"variant='readOnly'"})," prop."]}),`
`,e.jsx(c,{code:T}),`
`,e.jsx(n.h3,{id:"removable-pills",children:"Removable Pills"}),`
`,e.jsxs(n.p,{children:["Removable ",e.jsx(n.code,{children:"Pill"}),"s display an ",e.jsx(n.code,{children:"X"}),` icon after the label. They have a smaller, more specific focus
state and click target to be more intentional about their actions and to avoid unintended removal.`]}),`
`,e.jsxs(n.p,{children:["You can define a removable ",e.jsx(n.code,{children:"Pill"})," by providing a ",e.jsx(n.code,{children:"variant='removable'"})," prop."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<Pill variant="removable">
  <Pill.Label>Pink Shirts</Pill.Label>
  <Pill.IconButton aria-label="Remove" onClick={() => console.warn('clicked')} />
</Pill>
`})}),`
`,e.jsxs(n.p,{children:["In this case, we use a ",e.jsx(n.code,{children:"Pill.IconButton"})," because the ",e.jsx(n.code,{children:"X"}),` becomes the focusable and clickable
element. `,e.jsx(n.code,{children:"Pill.Label"})," is the item name. ",e.jsx(n.code,{children:"aria-label"})," on ",e.jsx(n.code,{children:"Pill.IconButton"}),` is the action, such as
"Remove".`]}),`
`,e.jsxs(n.p,{children:["The default icon for ",e.jsx(n.code,{children:"Pill.IconButton"})," is ",e.jsx(n.code,{children:"xSmallIcon"}),` but this can also be overwritten by passing
an `,e.jsx(n.code,{children:"icon"})," prop to ",e.jsx(n.code,{children:"Pill.IconButton"})]}),`
`,e.jsx(c,{code:W}),`
`,e.jsx(n.h3,{id:"list-of-pills",children:"List of Pills"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"Pill"}),`s often represent several related items, such as a filtered set of categories or skills. Use a
`,e.jsx(n.code,{children:"ul"})," with one ",e.jsx(n.code,{children:"li"})," per ",e.jsx(n.code,{children:"Pill"}),". Lay the list out with ",e.jsx(n.code,{children:"createStyles"}),": ",e.jsx(n.code,{children:"display: 'flex'"}),`,
`,e.jsx(n.code,{children:"flexWrap: 'wrap'"}),", and a ",e.jsx(n.code,{children:"gap"}),` token. Reset the list’s default margin, padding, and markers so
spacing comes from `,e.jsx(n.code,{children:"gap"}),"."]}),`
`,e.jsxs(n.p,{children:["Each ",e.jsx(n.code,{children:"Pill"})," keeps its own accessible name and tab stop. ",e.jsx(n.code,{children:"Pill"}),` does not move focus between items
with arrow keys. Removing a pill should move focus to the next pill’s remove button, or to the
previous one when the removed pill is last. When no pill remains, focus moves to an empty state
with `,e.jsx(n.code,{children:"tabIndex={-1}"}),", so it can take focus without joining the tab order. ",e.jsx(n.code,{children:"Pill"}),` does not do this
itself. The example below handles it in the remove handler. See
`,e.jsx(n.a,{href:"#accessibility-requirements",children:"Focus after removal"}),"."]}),`
`,e.jsx(c,{code:B}),`
`,e.jsx(n.h3,{id:"custom-styles",children:"Custom Styles"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"Pill"})," supports custom styling via the ",e.jsx(n.code,{children:"cs"}),` prop. For more information, check our
`,e.jsx(n.a,{href:"https://workday.github.io/canvas-kit/?path=/docs/styling-guides-customizing-styles--docs",rel:"nofollow",children:'"How To Customize Styles"'}),`
or view the example below.`]}),`
`,e.jsx(c,{code:C}),`
`,e.jsx(n.h2,{id:"accessibility",children:"Accessibility"}),`
`,e.jsxs(n.p,{children:[`The primary accessibility goal is a visible, programmatically determinable name on the element that
performs the action. A default `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill"})})," is a native button. ",e.jsx(n.code,{children:'variant="readOnly"'}),` is static text.
`,e.jsx(n.code,{children:'variant="removable"'})," keeps the action on ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})}),"."]}),`
`,e.jsxs(n.p,{children:["Use ",e.jsx(n.a,{href:"https://workday.github.io/canvas-kit/?path=/docs/components-buttons--docs#accessibility",rel:"nofollow",children:"Button"}),` for a general action that is not a label or filter
token. Use `,e.jsx(n.a,{href:"https://workday.github.io/canvas-kit/?path=/docs/components-hyperlink--docs",rel:"nofollow",children:"Hyperlink"})," when the control navigates to a URL. ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill"})}),` does
not set `,e.jsx(n.code,{children:"aria-pressed"}),", ",e.jsx(n.code,{children:"aria-checked"}),", or ",e.jsx(n.code,{children:"aria-selected"}),"."]}),`
`,e.jsxs(n.p,{children:["See the ",e.jsx(n.a,{href:"https://www.w3.org/WAI/ARIA/apg/patterns/button/",rel:"nofollow",children:"Button pattern (APG)"}),` and Canvas Kit
`,e.jsx(n.a,{href:"https://workday.github.io/canvas-kit/?path=/docs/guides-accessibility-overview--docs",rel:"nofollow",children:"Accessibility overview"}),"."]}),`
`,e.jsx(n.h3,{id:"minimum-accessible-structure",children:"Minimum Accessible Structure"}),`
`,e.jsxs(n.p,{children:["The following matches ",e.jsx(n.a,{href:"#basic-pills",children:"Basic Pills"}),", ",e.jsx(n.a,{href:"#read-only",children:"Read Only"}),`, and
`,e.jsx(n.a,{href:"#removable-pills",children:"Removable Pills"}),". A text-only pill can use visible children. ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})}),` is
required for the item name on `,e.jsx(n.code,{children:'variant="removable"'}),"."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import {Pill} from '@workday/canvas-kit-react/pill';

<Pill onClick={() => {}}>
  <Pill.Icon aria-label="Add user" />
  <Pill.Label>Regina Skeltor</Pill.Label>
</Pill>;

<Pill variant="readOnly">Read-only</Pill>;

<Pill variant="removable">
  <Pill.Label>Pink Shirts</Pill.Label>
  <Pill.IconButton aria-label="Remove" onClick={() => {}} />
</Pill>;
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})})," is only for ",e.jsx(n.code,{children:'variant="removable"'}),`. On the default pill it would nest a button
inside a button.`]}),`
`,e.jsx(n.h3,{id:"built-in-behaviors",children:"Built-in Behaviors"}),`
`,e.jsxs(n.p,{children:["Canvas Kit applies these automatically. ",e.jsx(n.strong,{children:"Do not duplicate them"})," in consuming code."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"ARIA and DOM"})," (",e.jsx(n.em,{children:"applied by Pill"}),"):"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:["Default ",e.jsx(n.code,{children:"Pill"})]}),": Renders a native ",e.jsx(n.code,{children:"<button>"}),`. Visible content inside that button forms its
accessible name, in DOM order. Neither this button nor `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})})," sets ",e.jsx(n.code,{children:"type"}),`. In a
form, a `,e.jsx(n.code,{children:"<button>"})," with no ",e.jsx(n.code,{children:"type"})," submits the form."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"id"})}),": An ",e.jsx(n.code,{children:"id"})," is assigned unless you pass ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"id"})}),". ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})})," uses ",e.jsx(n.code,{children:"label-${id}"}),`.
`,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})}),"’s icon uses ",e.jsx(n.code,{children:"removable-${id}"}),". That id is not copied onto the default button."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})}),": Sets ",e.jsx(n.code,{children:'id="label-${id}"'}),". When ",e.jsx(n.code,{children:"maxWidth"}),` truncates the label, the full text stays
in the accessibility tree. The overflow tooltip does not set `,e.jsx(n.code,{children:"aria-label"})," or ",e.jsx(n.code,{children:"aria-describedby"}),`.
See `,e.jsx(n.a,{href:"https://workday.github.io/canvas-kit/?path=/docs/components-popups-tooltip--docs",rel:"nofollow",children:"Tooltip"})," overflowing content."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Icon"})}),": Renders ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"SystemIcon"})})," with ",e.jsx(n.code,{children:'role="img"'}),". An ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"aria-label"})})," on ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Icon"})}),`
is included in the parent button’s accessible name, in DOM order.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Avatar"})}),": Passes ",e.jsx(n.code,{children:"isDecorative"}),` to
`,e.jsx(n.a,{href:"https://workday.github.io/canvas-kit/?path=/docs/components-indicators-avatar--docs#accessibility",rel:"nofollow",children:"Avatar"}),`, so the photo is hidden from assistive
technology. `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"name"})}),` supplies the initials shown when there is no image or the image has not
loaded. On a default pill those initials are inside the button and are part of its accessible name
while they are visible. On a removable pill they sit outside `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})}),`, so they are
not part of that button’s name.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:'variant="readOnly"'})}),": Renders a ",e.jsx(n.code,{children:"<span>"}),", not a button, sets that span’s ",e.jsx(n.code,{children:"id"}),` to the model id,
and wraps `,e.jsx(n.code,{children:"children"})," in ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})}),". The span is not in the tab order. Another ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})}),`
inside duplicates `,e.jsx(n.code,{children:"label-${id}"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:'variant="removable"'})}),": Renders a ",e.jsx(n.code,{children:"<span>"}),` for the pill. That span is not focusable.
`,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})})," renders the ",e.jsx(n.code,{children:"<button>"}),", does not render its ",e.jsx(n.code,{children:"children"}),`, and sets
`,e.jsx(n.code,{children:"aria-labelledby"}),` to the icon id and the label id. The button’s accessible name is the icon
`,e.jsx(n.strong,{children:e.jsx(n.code,{children:"aria-label"})})," plus the ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})}),` text, in that order. Visible text that is not inside
`,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})})," is not part of that name."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"disabled"})}),": On the default pill, sets the native ",e.jsx(n.code,{children:"disabled"}),` attribute on the button. On a
removable pill, sets it on `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})}),". Disabled buttons are skipped in the tab order."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"ref"})}),": Forwards to the root element: the ",e.jsx(n.code,{children:"<button>"})," for a default pill, or the ",e.jsx(n.code,{children:"<span>"}),` for
`,e.jsx(n.code,{children:"readOnly"})," and ",e.jsx(n.code,{children:"removable"}),"."]}),`
`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Keyboard"})," (",e.jsxs(n.em,{children:["native ",e.jsx(n.code,{children:"<button>"})," behavior"]}),"):"]}),`
`,e.jsxs(n.p,{children:["The default ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill"})})," and ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})})," use native button keyboard support: ",e.jsx("kbd",{children:"Tab"}),` /
`,e.jsx("kbd",{children:"Shift"}),"+",e.jsx("kbd",{children:"Tab"})," for focus order, and ",e.jsx("kbd",{children:"Enter"})," or ",e.jsx("kbd",{children:"Space"}),` to
activate. A read-only pill is not in the tab order and has no keyboard action. Canvas Kit does not
move focus when a removable pill is removed. Moving focus to a remaining pill is application
behavior. See `,e.jsx(n.a,{href:"#accessibility-requirements",children:"Focus after removal"}),"."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Screen reader expectations"})," (",e.jsx(n.em,{children:"when built-in behaviors are used as intended"}),"):"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["On a default pill, assistive technology announces the button name and role. With ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Icon"})}),`
`,e.jsx(n.code,{children:'aria-label="Add user"'})," and ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})}),` “Regina Skeltor”, that is “Add user Regina Skeltor,
button”. With visible text “Shoes” and `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Count"})})," “30”, that is “Shoes 30, button”."]}),`
`,e.jsxs(n.li,{children:["A decorative ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Avatar"})}),` photo is not announced. On a default pill, visible initials are
spoken with `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})}),". With ",e.jsx(n.strong,{children:e.jsx(n.code,{children:'name="Regina Skeltor"'})}),` and no loaded image, initials “RS”
and label “Regina Skeltor” are announced as “RS Regina Skeltor, button”. After the photo loads,
the initials are removed and the name is “Regina Skeltor, button”. On a removable pill, those
initials are not part of the button name.`]}),`
`,e.jsxs(n.li,{children:[`On a removable pill, assistive technology announces the remove button, not the surrounding span.
With `,e.jsx(n.strong,{children:e.jsx(n.code,{children:'aria-label="Remove"'})})," and ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})}),` “Pink Shirts”, that is “Remove Pink Shirts,
button”.`]}),`
`,e.jsx(n.li,{children:"Disabled buttons are announced as unavailable and are not in the tab order."}),`
`,e.jsx(n.li,{children:"Read-only pill text is static. It is not announced as a button."}),`
`,e.jsx(n.li,{children:"Truncated text is still the accessible name. The overflow tooltip is not announced."}),`
`]}),`
`,e.jsx(n.h3,{id:"accessibility-requirements",children:"Accessibility Requirements"}),`
`,e.jsxs(n.p,{children:["Required in application code for an accessible pill. Rows marked ",e.jsx(n.em,{children:"(conditional)"}),` apply only when the
situation matches—otherwise omit.`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"If no design spec is provided:"})," use a default ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill"})}),` with non-empty visible text. Omit
`,e.jsx(n.strong,{children:e.jsx(n.code,{children:"disabled"})})," unless the action is unavailable."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Focus after removal"})," ",e.jsx(n.em,{children:"(conditional)"}),":"]}),`
`,e.jsxs(n.p,{children:["When ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})}),` removes its own pill, move focus to an element that remains. Prefer the
next pill’s `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})}),`. When the removed pill is last, use the previous pill’s
`,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})}),`. When no pill remains, move focus to an element that stays on the page.
`,e.jsx(n.a,{href:"#list-of-pills",children:"List of Pills"})," uses an empty state with ",e.jsx(n.code,{children:"tabIndex={-1}"}),`. A control that adds a pill
is another option. Attach `,e.jsx(n.code,{children:"ref"})," to ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})}),". A ",e.jsx(n.code,{children:"ref"})," on the removable ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill"})}),` points
at the `,e.jsx(n.code,{children:"<span>"}),", which cannot take focus. The example moves focus in the remove handler."]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Requirement"}),e.jsx(n.th,{children:"How to satisfy"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Accessible name"}),e.jsxs(n.td,{children:["Non-empty visible text. On ",e.jsx(n.code,{children:'variant="removable"'}),", put that text in ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})}),"."]})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:["Read-only ",e.jsx(n.em,{children:"(conditional)"})]}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:'variant="readOnly"'})," and visible text as children. The component wraps those children in ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})}),". Do not add another ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})}),"."]})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:["Removable ",e.jsx(n.em,{children:"(conditional)"})]}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:'variant="removable"'}),", ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})})," with the item name, and ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})})," with an action ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"aria-label"})})," such as ",e.jsx(n.code,{children:'"Remove"'})," plus the remove ",e.jsx(n.code,{children:"onClick"}),". The announced name is the action plus the label."]})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:["Focus after removal ",e.jsx(n.em,{children:"(conditional)"})]}),e.jsxs(n.td,{children:["When the focused ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})})," removes its pill, move focus to the next ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})}),", the previous one when it was last, or an empty state with ",e.jsx(n.code,{children:"tabIndex={-1}"})," when the list is empty. Attach ",e.jsx(n.code,{children:"ref"})," to ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})}),"."]})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:["Leading icon ",e.jsx(n.em,{children:"(conditional)"})]}),e.jsxs(n.td,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Icon"})})," with a non-empty ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"aria-label"})})," that describes the icon. That label is spoken with the pill text, so it should add meaning."]})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:["Avatar ",e.jsx(n.em,{children:"(conditional)"})]}),e.jsxs(n.td,{children:["Keep the person’s full name in ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})}),". ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Avatar"})})," hides the photo. ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"name"})})," supplies initials only, and those initials disappear once the image loads."]})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:["Count ",e.jsx(n.em,{children:"(conditional)"})]}),e.jsxs(n.td,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Count"})})," with text that still makes sense when spoken after the label, as in ",e.jsx(n.a,{href:"#count",children:"Count"}),"."]})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:["Disabled ",e.jsx(n.em,{children:"(conditional)"})]}),e.jsxs(n.td,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"disabled"})})," on ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill"})})," when the action is unavailable. Canvas Kit sets the native ",e.jsx(n.code,{children:"disabled"})," attribute on the default button, or on ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})})," for ",e.jsx(n.code,{children:'variant="removable"'}),"."]})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:["Inside a form ",e.jsx(n.em,{children:"(conditional)"})]}),e.jsxs(n.td,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:'type="button"'})})," on the default ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill"})}),", or on ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})})," when the pill is removable, when activating it must not submit the form."]})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:["Group of pills ",e.jsx(n.em,{children:"(conditional)"})]}),e.jsxs(n.td,{children:["A ",e.jsx(n.code,{children:"ul"})," with one ",e.jsx(n.code,{children:"li"})," per pill, as in ",e.jsx(n.a,{href:"#list-of-pills",children:"List of Pills"}),". Each pill still needs its own name."]})]})]})]}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Summary for code generation:"})}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"REQUIRED:"})," a default ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill"})})," with non-empty visible text"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"CONDITIONAL:"})," ",e.jsx(n.code,{children:'variant="readOnly"'})," with text children only; ",e.jsx(n.code,{children:'variant="removable"'}),` with
`,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})})," and an action ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"aria-label"})})," on ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})}),"; a ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Icon"})}),`
`,e.jsx(n.strong,{children:e.jsx(n.code,{children:"aria-label"})})," that adds meaning; the person’s full name in ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})}),` when using
`,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Avatar"})}),", with ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"name"})})," used only for initials; ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Count"})}),` text that makes sense
when spoken; `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"disabled"})})," on ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill"})})," when the action is unavailable; ",e.jsx(n.strong,{children:e.jsx(n.code,{children:'type="button"'})}),` on
the pill button or `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})}),`
inside a form; list markup; when removal unmounts the focused
`,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})}),", move focus to the next or previous ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})}),`, or to an empty
state with `,e.jsx(n.code,{children:"tabIndex={-1}"})," when no pill remains"]}),`
`]}),`
`,e.jsx(n.h3,{id:"anti-patterns",children:"Anti-Patterns"}),`
`,e.jsxs(n.p,{children:["Do ",e.jsx(n.strong,{children:"not"})," generate code that does the following (see ",e.jsx(n.strong,{children:"Accessibility Requirements"}),` above for what
to supply instead):`]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Use a ",e.jsx(n.code,{children:"<div>"}),", ",e.jsx(n.code,{children:"<span>"}),", or ",e.jsx(n.code,{children:'role="button"'})," in place of a default ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill"})}),", or set ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"as"})}),` to a
non-button element — the default `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill"})})," is already a ",e.jsx(n.code,{children:"<button>"})]}),`
`,e.jsxs(n.li,{children:["Use ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})})," on a default ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill"})}),", or omit it on ",e.jsx(n.code,{children:'variant="removable"'}),` — only the
removable variant’s `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})})," is the button"]}),`
`,e.jsxs(n.li,{children:["Remove a focused ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})})," and leave focus on ",e.jsx(n.code,{children:"document.body"}),` — move focus to the next
or previous `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})}),", or to an empty state with ",e.jsx(n.code,{children:"tabIndex={-1}"}),` when no pill remains.
Attach `,e.jsx(n.code,{children:"ref"})," to ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})}),"; a ",e.jsx(n.code,{children:"ref"})," on the removable ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill"})})," points at the ",e.jsx(n.code,{children:"<span>"})]}),`
`,e.jsxs(n.li,{children:["Omit ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})})," on a removable pill, or put the item name only in ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})}),`
`,e.jsx(n.strong,{children:e.jsx(n.code,{children:"aria-label"})})," or as ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})}),` children — the button name is the action
`,e.jsx(n.strong,{children:e.jsx(n.code,{children:"aria-label"})})," plus ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})})]}),`
`,e.jsxs(n.li,{children:["Repeat the item name in ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.IconButton"})})," ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"aria-label"})})," when ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})}),` already has
it — `,e.jsx(n.code,{children:'aria-label="Remove Pink Shirts"'}),` with label “Pink Shirts” is announced as “Remove Pink
Shirts Pink Shirts, button”`]}),`
`,e.jsxs(n.li,{children:["Set ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"aria-label"})})," on the ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill"})}),` container when visible text already names it — that
replaces the visible name on a default pill, and on a removable pill it is on the `,e.jsx(n.code,{children:"<span>"}),`, not
the button`]}),`
`,e.jsxs(n.li,{children:["Omit ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"aria-label"})})," on ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Icon"})}),", or copy the ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})}),` text into that
`,e.jsx(n.strong,{children:e.jsx(n.code,{children:"aria-label"})})]}),`
`,e.jsxs(n.li,{children:["Use ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Avatar"})})," ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"name"})})," as the only name, or pass ",e.jsx(n.code,{children:"isDecorative={false}"}),` — the photo is
hidden, and initials are not the person’s name. Keep the full name in `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})})]}),`
`,e.jsxs(n.li,{children:["Add ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})})," inside ",e.jsx(n.code,{children:'variant="readOnly"'}),` — the component already wraps those children in
`,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})}),", and a second one duplicates ",e.jsx(n.code,{children:"label-${id}"})]}),`
`,e.jsxs(n.li,{children:["Add ",e.jsx(n.code,{children:"tabIndex"})," to a read-only pill or ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Label"})}),` so the overflow tooltip can be focused —
the full text is already in the accessibility tree. See `,e.jsx(n.a,{href:"https://workday.github.io/canvas-kit/?path=/docs/components-popups-tooltip--docs",rel:"nofollow",children:"Tooltip"})]}),`
`,e.jsxs(n.li,{children:["Set ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"aria-pressed"})}),", ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"aria-checked"})}),", ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"aria-selected"})}),", ",e.jsx(n.code,{children:'role="listbox"'}),`, or a roving
tabindex — `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill"})}),` does not implement a selection widget. Use
`,e.jsx(n.a,{href:"https://workday.github.io/canvas-kit/?path=/docs/components-inputs-checkbox--docs#accessibility",rel:"nofollow",children:"Checkbox"}),` or
`,e.jsx(n.a,{href:"https://workday.github.io/canvas-kit/?path=/docs/components-buttons-segmented-control--docs",rel:"nofollow",children:"Segmented Control"})," when that is the interaction"]}),`
`,e.jsxs(n.li,{children:["Use ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"aria-disabled"})})," instead of ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"disabled"})})," on ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill"})})]}),`
`,e.jsxs(n.li,{children:["Pass ",e.jsx(n.code,{children:'variant="default"'})," — omit ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"variant"})})," for the interactive button"]}),`
`,e.jsxs(n.li,{children:["Use a default ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill"})})," for URL navigation — use ",e.jsx(n.a,{href:"https://workday.github.io/canvas-kit/?path=/docs/components-hyperlink--docs",rel:"nofollow",children:"Hyperlink"})]}),`
`]}),`
`,e.jsx(n.h2,{id:"component-api",children:"Component API"}),`
`,e.jsx(F,{name:"Pill",fileName:"/react/"})]})}function Q(s={}){const{wrapper:n}={...N(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(_,{...s})}):_(s)}const Z={title:"Components/Indicators/Pill",component:i,tags:["autodocs"],parameters:{docs:{page:Q}}},b={render:T},v={render:A},g={render:I},f={render:L},y={render:W},P={render:B},k={render:C};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: WithReadOnlyExample
}`,...b.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: WithAvatarExample
}`,...v.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: BasicExample
}`,...g.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: WithCountExample
}`,...f.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: WithRemovableExample
}`,...y.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: WithListExample
}`,...P.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: CustomStylesExample
}`,...k.parameters?.docs?.source}}};const En=["WithReadOnly","WithAvatar","Basic","WithCount","WithRemovable","WithList","CustomStyles"];export{g as Basic,k as CustomStyles,v as WithAvatar,f as WithCount,P as WithList,b as WithReadOnly,y as WithRemovable,En as __namedExportsOrder,Z as default};
