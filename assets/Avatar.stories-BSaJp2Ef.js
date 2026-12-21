import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as k}from"./index-3YbjYt95.js";import{ae as S}from"./index-DDNpHSgo.js";import{E as s,c as D}from"./union-__KwQskw.js";import"./index-IfJi-UCQ.js";import{A as r,B as b}from"./Avatar-mFLHmWTo.js";import{f as I}from"./focusRing-x0UZ3cKd.js";import{T}from"./Tooltip-DoM63pz8.js";import{a as i}from"./cs-Dd8HC6uL.js";import{p as B}from"./px2rem-C0KbprIx.js";import{ab as C,ac as N}from"./palette-C5_1-fXM.js";import{T as w}from"./Text-CndreLNL.js";import{g as x}from"./gap-BWoDSg_j.js";import"./iframe-DPb-2n-i.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./sparkle-BslGVtot.js";import"./SystemIcon-ByCc98-g.js";import"./Svg-CJfJ6HfB.js";import"./components-B3vWszzV.js";import"./StatusIndicator-6yjDOyZ0.js";import"./mergeStyles-CM7jwvOo.js";import"./Box-DcJw1WMC.js";import"./index-CjRKx2l9.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./useConstant-B_SD0x5s.js";import"./flex-BRSVrjeE.js";import"./grid-D0QC8MFa.js";import"./cornerShape-bQjISLlb.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./Card-DveVSS_X.js";import"./document-DzsVpWm5.js";import"./ExternalHyperlink-CX3UNgr-.js";import"./Hyperlink-DhkkOJwf.js";import"./external-link-CdxE1aOD.js";import"./SecondaryButton-CJEtXOOb.js";import"./BaseButton-B_vMsMag.js";import"./Button-Cphhqpdp.js";import"./index-BOUtKXIx.js";import"./type-Ca0CdkFB.js";import"./lerna-BNwu13h0.js";import"./CanvasProvider-Bm5TVIq9.js";import"./TertiaryButton-DHIsmJZ2.js";import"./depth-oIeCmrEF.js";import"./size-CZPPovtQ.js";import"./TypeLevelComponents-BVyF9T-V.js";import"./ColorPicker-iNuv00DU.js";import"./ColorInput-c_k6gvSB.js";import"./check-small-CBwIpb4a.js";import"./TextInput-ekF0EM3L.js";import"./types-DXdjelYI.js";import"./FormField-BRWdGMm6.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./check-Db6gyT_Z.js";import"./Expandable-DQ-xGTjB.js";import"./useDisclosureModel-ySjWLcPL.js";import"./chevron-up-lwnM32Mx.js";import"./Dialog-CzIOvK8o.js";import"./Popup-CaHAplYf.js";import"./getTransformFromPlacement-D0Gm-7Kz.js";import"./x-cwMen_uh.js";import"./Popper-CMK4Opjl.js";import"./isElementRTL-lizwOp5U.js";import"./usePopupTarget-Cd0mDkQK.js";import"./useInitialFocus-C-EaYkef.js";import"./useReturnFocus-9Byjua6U.js";import"./useCloseOnEscape-C-OFmXbY.js";import"./useFocusRedirect-B_qVyOxn.js";import"./Breadcrumbs-BroQ9LFp.js";import"./useOverflowListItemMeasure-D8yAzd0N.js";import"./useListItemRegister-CDXaShZp.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-BTm-puC6.js";import"./useTooltip-CLC97ZjR.js";import"./OverflowTooltip-CzquRaWB.js";import"./useListItemRovingFocus-OaEZvxWE.js";import"./useListItemSelect-sXLNEtQw.js";import"./chevron-right-small-A7v_1Sr1.js";import"./related-actions-BQSkzjZR.js";import"./useOverflowListTarget-B-s0ikuW.js";import"./Flex-CxY4zsFI.js";import"./Table-ChAPMd2N.js";const p=()=>e.jsx(r,{name:"John Doe"});p.__RAW__=`import {Avatar} from '@workday/canvas-kit-react/avatar';

export const Basic = () => {
  return <Avatar name="John Doe" />;
};
`;const _=i({cursor:"pointer",backgroundColor:N,color:C,borderRadius:"50%",border:"none",padding:"0",margin:"0",display:"flex",alignItems:"center",span:{cursor:"pointer"},"&:focus-visible, &.focus":{...I({separation:2})}}),j=()=>e.jsx(T,{title:"View Profile John Doe",children:e.jsx(b,{size:B(56),cs:_,as:"button",onClick:()=>console.log("clicked"),children:e.jsx(b.Name,{name:"John Doe"})})});j.__RAW__=`import {BaseAvatar} from '@workday/canvas-kit-react/avatar';
import {focusRing} from '@workday/canvas-kit-react/common';
import {Tooltip} from '@workday/canvas-kit-react/tooltip';
import {createStyles, px2rem} from '@workday/canvas-kit-styling';
import {base} from '@workday/canvas-tokens-web';

const customStyles = createStyles({
  cursor: 'pointer',
  backgroundColor: base.magenta300,
  color: base.magenta800,
  borderRadius: '50%',
  border: 'none',
  padding: '0',
  margin: '0',
  display: 'flex',
  alignItems: 'center',
  span: {
    cursor: 'pointer',
  },
  '&:focus-visible, &.focus': {
    ...focusRing({separation: 2}),
  },
});

export const Custom = () => {
  return (
    <Tooltip title="View Profile John Doe">
      <BaseAvatar
        size={px2rem(56)}
        cs={customStyles}
        as="button"
        onClick={() => console.log('clicked')}
      >
        <BaseAvatar.Name name="John Doe" />
      </BaseAvatar>
    </Tooltip>
  );
};
`;const z=""+new URL("nicholas-avatar-CDSXduJt.jpg",import.meta.url).href,R=i({display:"inline-flex",gap:x.sm,alignItems:"center"}),v=()=>e.jsxs("div",{className:R,children:[e.jsx(r,{name:"Nicholas Smith",isDecorative:!0,url:z,objectFit:"cover",size:"small"}),e.jsx(w,{children:"Nicholas Smith"})]});v.__RAW__=`import {Avatar} from '@workday/canvas-kit-react/avatar';
import {Text} from '@workday/canvas-kit-react/text';
import {createStyles} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

// @ts-ignore
import nicholasAvatar from './nicholas-avatar.jpg';

const containerStyles = createStyles({
  display: 'inline-flex',
  gap: system.gap.sm,
  alignItems: 'center',
});
export const Decorative = () => {
  return (
    <div className={containerStyles}>
      <Avatar
        name="Nicholas Smith"
        isDecorative
        url={nicholasAvatar}
        objectFit="cover"
        size="small"
      />
      <Text>Nicholas Smith</Text>
    </div>
  );
};
`;const E=i({display:"inline-flex",gap:x.sm,alignItems:"center"}),u=()=>e.jsxs("div",{className:E,children:[e.jsx(r,{name:"Nicholas Smith",isDecorative:!0,size:"small"}),e.jsx(w,{children:"Nicholas Smith"})]});u.__RAW__=`import {Avatar} from '@workday/canvas-kit-react/avatar';
import {Text} from '@workday/canvas-kit-react/text';
import {createStyles} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

const containerStyles = createStyles({
  display: 'inline-flex',
  gap: system.gap.sm,
  alignItems: 'center',
});
export const DecorativeInitials = () => {
  return (
    <div className={containerStyles}>
      <Avatar name="Nicholas Smith" isDecorative size="small" />
      <Text>Nicholas Smith</Text>
    </div>
  );
};
`;const g=()=>e.jsx(r,{name:"Happy Doggo",url:"https://picsum.photos/id/237/300/200",objectFit:"cover",size:"medium"});g.__RAW__=`import {Avatar} from '@workday/canvas-kit-react/avatar';

export const Image = () => {
  return (
    <Avatar
      name="Happy Doggo"
      url={'https://picsum.photos/id/237/300/200'}
      objectFit="cover"
      size="medium"
    />
  );
};
`;const W=i({display:"inline-flex",gap:x.sm}),y=()=>e.jsxs("div",{className:W,children:[e.jsx(r,{name:"John Doe",size:"extraExtraSmall"}),e.jsx(r,{name:"Logan McNeil",size:"extraSmall"}),e.jsx(r,{name:"Wonder Woman",size:"small"}),e.jsx(r,{name:"Iron Man",size:"medium"}),e.jsx(r,{name:"Peter Parker",size:"large"}),e.jsx(r,{name:"Bruce Banner",size:"extraLarge"}),e.jsx(r,{name:"Elektra",size:"extraExtraLarge"})]});y.__RAW__=`import {Avatar} from '@workday/canvas-kit-react/avatar';
import {createStyles} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

const containerStyles = createStyles({
  display: 'inline-flex',
  gap: system.gap.sm,
});

export const Size = () => {
  return (
    <div className={containerStyles}>
      <Avatar name="John Doe" size="extraExtraSmall" />
      <Avatar name="Logan McNeil" size="extraSmall" />
      <Avatar name="Wonder Woman" size="small" />
      <Avatar name="Iron Man" size="medium" />
      <Avatar name="Peter Parker" size="large" />
      <Avatar name="Bruce Banner" size="extraLarge" />
      <Avatar name="Elektra" size="extraExtraLarge" />
    </div>
  );
};
`;const J=i({display:"inline-flex",gap:x.sm}),f=()=>e.jsxs("div",{className:J,children:[e.jsx(r,{name:"John Doe",variant:"blue"}),e.jsx(r,{name:"Logan McNeil",variant:"amber"}),e.jsx(r,{name:"Wonder Woman",variant:"teal"}),e.jsx(r,{name:"Elektra",variant:"purple"}),e.jsx(r,{name:"Mary Jane",variant:"magenta"}),e.jsx(r,{name:"Green Arrow",variant:"green"})]});f.__RAW__=`import {Avatar} from '@workday/canvas-kit-react/avatar';
import {createStyles} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

const containerStyles = createStyles({
  display: 'inline-flex',
  gap: system.gap.sm,
});

export const Variant = () => {
  return (
    <div className={containerStyles}>
      <Avatar name="John Doe" variant="blue" />
      <Avatar name="Logan McNeil" variant="amber" />
      <Avatar name="Wonder Woman" variant="teal" />
      <Avatar name="Elektra" variant="purple" />
      <Avatar name="Mary Jane" variant="magenta" />
      <Avatar name="Green Arrow" variant="green" />
    </div>
  );
};
`;function A(a){const n={a:"a",blockquote:"blockquote",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...k(),...a.components};return e.jsxs(e.Fragment,{children:[e.jsx(S,{title:"Avatar",component:r,of:P}),`
`,e.jsx(n.h1,{id:"avatar",children:"Avatar"}),`
`,e.jsx(n.h2,{id:"installation",children:"Installation"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-sh",children:`yarn add @workday/canvas-kit-react
`})}),`
`,e.jsx(n.h2,{id:"usage",children:"Usage"}),`
`,e.jsx(n.h3,{id:"basic-example",children:"Basic Example"}),`
`,e.jsxs(n.p,{children:["The most basic usage requires only a ",e.jsx(n.code,{children:"name"}),` prop. The component automatically extracts and displays
the initials. If you want to display a different set of initials, you can use the
`,e.jsx(n.code,{children:"preferredInitials"})," prop."]}),`
`,e.jsx(s,{code:p}),`
`,e.jsx(n.h3,{id:"image-avatar",children:"Image Avatar"}),`
`,e.jsxs(n.p,{children:["You can display a profile image by providing the ",e.jsx(n.code,{children:"url"})," prop."]}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:["Note: The ",e.jsx(n.code,{children:"url"})," and the ",e.jsx(n.code,{children:"name"})," prop is required for the image avatar. The ",e.jsx(n.code,{children:"name"}),` is used for the
`,e.jsx(n.code,{children:"alt"})," attribute on the image."]}),`
`]}),`
`,e.jsx(n.h4,{id:"image-fallback-behavior",children:"Image Fallback Behavior"}),`
`,e.jsx(n.p,{children:"The Avatar component includes intelligent fallback handling:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["While the image loads, the user's initials are displayed using the ",e.jsx(n.code,{children:"name"})," prop"]}),`
`,e.jsx(n.li,{children:"If the image fails to load, initials remain visible"}),`
`,e.jsxs(n.li,{children:["The ",e.jsx(n.code,{children:"name"})," prop serves as both the alt text and fallback content"]}),`
`]}),`
`,e.jsx(s,{code:g}),`
`,e.jsx(n.h3,{id:"sizes",children:"Sizes"}),`
`,e.jsx(n.p,{children:"The Avatar component supports the following sizes:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"extraExtraSmall"})," is 24px x 24px"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"extraSmall"})," is 32px x 32px"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"small"})," is 40px x 40px"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"medium"})," is 48px x 48px"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"large"})," is 72px x 72px"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"extraLarge"})," is 96px x 96px"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"extraExtraLarge"})," is 120px x 120px"]}),`
`]}),`
`,e.jsx(s,{code:y}),`
`,e.jsx(n.h3,{id:"variants",children:"Variants"}),`
`,e.jsx(n.p,{children:"Choose from four predefined color schemes:"}),`
`,e.jsx(s,{code:f}),`
`,e.jsx(n.h3,{id:"advanced-custom-component",children:"Advanced Custom Component"}),`
`,e.jsxs(n.p,{children:["For complete control over styling and behavior, use the ",e.jsx(n.code,{children:"BaseAvatar"})," component:"]}),`
`,e.jsx(s,{code:j}),`
`,e.jsx(n.h3,{id:"decorative-avatar",children:"Decorative Avatar"}),`
`,e.jsxs(n.p,{children:["If the Avatar is rendered next to the user's name, set ",e.jsx(n.code,{children:"isDecorative"})," to ",e.jsx(n.code,{children:"true"}),` to hide the image
and fallback initials from assistive technology. This avoids announcing the same name twice.`]}),`
`,e.jsx(s,{code:v}),`
`,e.jsx(n.p,{children:"The same applies when no image is provided:"}),`
`,e.jsx(s,{code:u}),`
`,e.jsx(n.h2,{id:"accessibility",children:"Accessibility"}),`
`,e.jsxs(n.p,{children:[`The primary accessibility goal is that every Avatar gives assistive technology a meaningful
identification of the person, or is hidden from it because the name is already available as text
next to the Avatar. An Avatar with a photo exposes `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"name"})})," as the image ",e.jsx(n.code,{children:"alt"}),`. An Avatar with
only initials exposes just the initials. Use `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Avatar"})}),` to represent a person with a photo or
initials. `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Avatar"})})," is not interactive. To make an avatar clickable, render ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"BaseAvatar"})}),` as a
`,e.jsx(n.code,{children:"button"})," or link, as shown in ",e.jsx(n.a,{href:"#advanced-custom-component",children:"Advanced Custom Component"}),`. For the
accessibility requirements of the interactive element itself, see
`,e.jsx(n.a,{href:"?path=/docs/components-buttons--docs#accessibility",children:"Button"}),` and
`,e.jsx(n.a,{href:"?path=/docs/components-hyperlink--docs#accessibility",children:"Hyperlink"}),"."]}),`
`,e.jsx(n.h3,{id:"minimum-accessible-structure",children:"Minimum Accessible Structure"}),`
`,e.jsxs(n.p,{children:["The following matches the ",e.jsx(n.a,{href:"#image-avatar",children:"Image Avatar"})," example: an ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Avatar"})}),` with a non-empty
`,e.jsx(n.strong,{children:e.jsx(n.code,{children:"name"})})," and a ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"url"})}),". The ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"name"})})," becomes the ",e.jsx(n.code,{children:"alt"})," text of the image."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import {Avatar} from '@workday/canvas-kit-react/avatar';

<Avatar name="Happy Doggo" url="https://picsum.photos/id/237/300/200" />;
`})}),`
`,e.jsx(n.h3,{id:"built-in-behaviors",children:"Built-in Behaviors"}),`
`,e.jsxs(n.p,{children:["Canvas Kit applies these automatically on ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Avatar"})}),". ",e.jsx(n.strong,{children:"Do not duplicate them"})," in consuming code."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"ARIA and DOM"})," (",e.jsx(n.em,{children:"applied by Avatar"}),"):"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"Avatar"})}),": Renders a ",e.jsx(n.code,{children:"div"})," with no role and no accessible name. ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"name"})}),` is not applied to
the root element, for example as `,e.jsx(n.code,{children:"aria-label"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"url"})}),": Renders an ",e.jsx(n.code,{children:"<img>"})," through ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"BaseAvatar.Image"})})," with ",e.jsx(n.code,{children:"alt"})," set to ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"name"})}),`. The
image is hidden with `,e.jsx(n.code,{children:"display: none"}),` until it loads, so assistive technology does not encounter it
before then.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Initials"}),": ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"BaseAvatar.Name"})})," renders a ",e.jsx(n.code,{children:"span"})," with the initials when there is no ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"url"})}),`,
and until the image has loaded or if it fails. These are the only content exposed to assistive
technology in those states.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"isDecorative"})}),": Removes ",e.jsx(n.code,{children:"alt"})," from the image and sets ",e.jsx(n.code,{children:"aria-hidden"}),` on both the image and the
initials.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Focus styling"}),": The Avatar stencil removes its own outline when the Avatar is inside a ",e.jsx(n.code,{children:"button"}),`
or link, so the interactive parent owns the focus boundary. When rendered as a stand-alone
`,e.jsx(n.code,{children:"button"}),` or link, it only sets a transparent focus outline, so supply your own visible focus
style.`]}),`
`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Keyboard"}),":"]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"Avatar"})}),` is not focusable and does not handle keyboard events. Any keyboard behavior comes from
the native `,e.jsx(n.code,{children:"button"})," or link it is rendered as, or placed inside."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Screen reader expectations"})," (",e.jsx(n.em,{children:`based on the markup Canvas Kit renders when built-in behaviors are
used as intended. Announcements vary by screen reader and browser.`}),"):"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["An Avatar with a loaded image exposes ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"name"})})," as the image's accessible name"]}),`
`,e.jsxs(n.li,{children:[`An Avatar with only initials, or whose image has not loaded or failed, exposes the initials as
text (for example, "JD"), not the full `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"name"})})]}),`
`,e.jsx(n.li,{children:"A decorative Avatar exposes nothing"}),`
`]}),`
`,e.jsx(n.h3,{id:"accessibility-requirements",children:"Accessibility Requirements"}),`
`,e.jsxs(n.p,{children:["Required in application code for an accessible Avatar. Rows marked ",e.jsx(n.em,{children:"(conditional)"}),` apply only when
the situation matches—otherwise omit.`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"If no design spec is provided:"})," pass a non-empty ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"name"})}),", and a ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"url"})}),` only when a photo is
available. Without a `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"url"})}),`, only the initials are exposed, so use that only when the initials
are enough for the context. Omit `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"isDecorative"})}),` unless the person's name is rendered as text
next to the Avatar. Omit `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"preferredInitials"})})," and rendering as a ",e.jsx(n.code,{children:"button"}),` or link unless the spec
requires them.`]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Requirement"}),e.jsx(n.th,{children:"How to satisfy"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Accessible name"}),e.jsxs(n.td,{children:["Non-empty ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"name"})})," on every ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Avatar"})}),". With a ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"url"})})," it is the image ",e.jsx(n.code,{children:"alt"}),". An empty string produces an empty ",e.jsx(n.code,{children:"alt"})," and no initials, so use ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"isDecorative"})})," instead."]})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:["Decorative Avatar ",e.jsx(n.em,{children:"(conditional)"})]}),e.jsxs(n.td,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"isDecorative"})})," when the person's name is rendered as text next to the Avatar, so the name is not announced twice. When there is no ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"url"})})," and the spec requires the full name, render the name as text next to the Avatar and set ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"isDecorative"})}),", because the initials alone do not expose it. See ",e.jsx(n.strong,{children:"Screen reader expectations"}),". Do not set it when the Avatar is the only representation of the person. See ",e.jsx(n.a,{href:"#decorative-avatar",children:"Decorative Avatar"}),"."]})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:["Custom initials ",e.jsx(n.em,{children:"(conditional)"})]}),e.jsxs(n.td,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"preferredInitials"})})," changes only the displayed initials. Keep ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"name"})})," as the person's full name because it is still used for the image ",e.jsx(n.code,{children:"alt"}),". See ",e.jsx(n.a,{href:"#basic-example",children:"Basic Example"}),"."]})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:["Interactive Avatar ",e.jsx(n.em,{children:"(conditional)"})]}),e.jsxs(n.td,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"BaseAvatar"})})," with ",e.jsx(n.code,{children:'as="button"'})," or a link, and an accessible name that describes the action. Initials alone are not a meaningful name. One way to supply it is to wrap the ",e.jsx(n.code,{children:"button"})," in a ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Tooltip"})})," whose ",e.jsx(n.code,{children:"title"})," describes the action. Add a visible ",e.jsx(n.code,{children:":focus-visible"})," style, as in the example. Only render it as a ",e.jsx(n.code,{children:"button"})," or link when the spec requires the avatar to be activated. See ",e.jsx(n.a,{href:"#advanced-custom-component",children:"Advanced Custom Component"}),"."]})]})]})]}),`
`,e.jsxs(n.p,{children:["A minimal interactive Avatar, matching ",e.jsx(n.a,{href:"#advanced-custom-component",children:"Advanced Custom Component"}),`. The
`,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Tooltip"})})," ",e.jsx(n.code,{children:"title"})," provides the accessible name that describes the action. The ",e.jsx(n.code,{children:":focus-visible"}),`
style supplies the visible focus indicator:`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import {BaseAvatar} from '@workday/canvas-kit-react/avatar';
import {focusRing} from '@workday/canvas-kit-react/common';
import {Tooltip} from '@workday/canvas-kit-react/tooltip';
import {createStyles} from '@workday/canvas-kit-styling';

const interactiveStyles = createStyles({
  '&:focus-visible, &.focus': {
    ...focusRing({separation: 2}),
  },
});

<Tooltip title="View profile John Doe">
  <BaseAvatar as="button" cs={interactiveStyles} onClick={() => console.log('clicked')}>
    <BaseAvatar.Name name="John Doe" />
  </BaseAvatar>
</Tooltip>;
`})}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Summary for code generation:"})}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"REQUIRED:"})," non-empty ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"name"})})]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"CONDITIONAL:"})," ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"url"})})," when a photo is available; ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"isDecorative"})}),` when the person's name is
rendered as text next to the Avatar, including an initials-only Avatar when the full name must be
available; `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"BaseAvatar"})})," as a ",e.jsx(n.code,{children:"button"}),` or link with an accessible name that describes the
action, for example via `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Tooltip"})}),", when the avatar is clickable"]}),`
`]}),`
`,e.jsx(n.h3,{id:"anti-patterns",children:"Anti-Patterns"}),`
`,e.jsxs(n.p,{children:["Do ",e.jsx(n.strong,{children:"not"})," generate code that does the following (see ",e.jsx(n.strong,{children:"Accessibility Requirements"}),` above for what
to supply instead):`]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Pass ",e.jsx(n.code,{children:"alt"})," to ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Avatar"})})," — the root is a ",e.jsx(n.code,{children:"div"}),`, so it has no effect. Canvas Kit sets the image
`,e.jsx(n.code,{children:"alt"})," from ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"name"})})]}),`
`,e.jsxs(n.li,{children:["Pass ",e.jsx(n.code,{children:"aria-label"})," to ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Avatar"})})," — the root is a ",e.jsx(n.code,{children:"div"}),` with no role, so the label is not reliably
announced. Pass `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"name"})})," instead, and do not duplicate what ",e.jsx(n.strong,{children:"Built-in Behaviors"}),` already
provide`]}),`
`,e.jsxs(n.li,{children:["Pass ",e.jsx(n.code,{children:"aria-hidden"})," to ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Avatar"})})," to hide it — use ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"isDecorative"})}),`, which also removes the
image `,e.jsx(n.code,{children:"alt"})," and hides the initials"]}),`
`,e.jsxs(n.li,{children:["Omit ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"isDecorative"})}),` when the person's name is rendered as text next to the Avatar — the name
is announced twice`]}),`
`,e.jsxs(n.li,{children:["Set ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"isDecorative"})}),` when the Avatar is the only representation of the person — it is hidden
from assistive technology`]}),`
`,e.jsxs(n.li,{children:["Assume ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"name"})})," is announced for an Avatar without a ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"url"})}),` — only the initials are exposed
(see `,e.jsx(n.strong,{children:"Screen reader expectations"}),")"]}),`
`,e.jsxs(n.li,{children:["Pass an empty or placeholder ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"name"})})]}),`
`,e.jsxs(n.li,{children:["Use ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"preferredInitials"})})," in place of ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"name"})})]}),`
`,e.jsxs(n.li,{children:["Render ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"BaseAvatar"})})," as a ",e.jsx(n.code,{children:"button"}),` or link without an accessible name that describes the action
— the initials become its accessible name. For example, wrap it in `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"Tooltip"})}),"."]}),`
`,e.jsxs(n.li,{children:["Render a clickable ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Avatar"})})," by adding an ",e.jsx(n.code,{children:"onClick"})," to a ",e.jsx(n.code,{children:"div"})," — use ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"BaseAvatar"})}),` as a
`,e.jsx(n.code,{children:"button"})," or link"]}),`
`,e.jsxs(n.li,{children:["Use ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"BaseAvatar"})})," for a standard person avatar — use ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Avatar"})}),", which wires ",e.jsx(n.code,{children:"alt"}),`, initials,
and `,e.jsx(n.strong,{children:e.jsx(n.code,{children:"isDecorative"})})]}),`
`,e.jsxs(n.li,{children:["Wrap an ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Avatar"})})," yourself inside a ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill"})})," — ",e.jsx(n.strong,{children:e.jsx(n.code,{children:"Pill.Avatar"})})," already sets ",e.jsx(n.code,{children:"isDecorative"})]}),`
`]}),`
`,e.jsx(n.h2,{id:"component-api",children:"Component API"}),`
`,e.jsx(D,{name:"Avatar",fileName:"/react/",hideDescription:!0})]})}function M(a={}){const{wrapper:n}={...k(),...a.components};return n?e.jsx(n,{...a,children:e.jsx(A,{...a})}):A(a)}const P={title:"Components/Indicators/Avatar",component:r,tags:["autodocs"],parameters:{docs:{page:M}}},t={render:p},o={render:g},c={render:y},l={render:f},d={render:j},h={render:v},m={render:u};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: BasicExample
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: ImageExample
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: SizeExample
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: VariantExample
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: CustomExample
}`,...d.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: DecorativeExample
}`,...h.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: DecorativeInitialsExample
}`,...m.parameters?.docs?.source}}};const bn=["Basic","Image","Size","Variant","Custom","Decorative","DecorativeInitials"];export{t as Basic,d as Custom,h as Decorative,m as DecorativeInitials,o as Image,c as Size,l as Variant,bn as __namedExportsOrder,P as default};
