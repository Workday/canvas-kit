import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{useMDXComponents as H}from"./index-3YbjYt95.js";import{ae as $}from"./index-DDNpHSgo.js";import{E as i,c as M}from"./union-__KwQskw.js";import{e as l}from"./index-IfJi-UCQ.js";import{S as o}from"./Skeleton-dmjtapVk.js";import{F as k}from"./Flex-CxY4zsFI.js";import{s as y}from"./shape-VKa7qdny.js";import{s}from"./size-DcaoVaup.js";import{B as a}from"./Box-DcJw1WMC.js";import{c as S}from"./CanvasProvider-Bm5TVIq9.js";import{g as t}from"./gap-BWoDSg_j.js";import{a1 as D,a2 as W,a3 as P}from"./palette-C5_1-fXM.js";import{k as O}from"./emotion-react.browser.esm-BO-VzNHx.js";import{p as V}from"./pattern-BLc7e6II.js";import{F as c}from"./FormField-BRWdGMm6.js";import{T as X}from"./TextInput-ekF0EM3L.js";import{C as N}from"./Checkbox-BX-ZvZCe.js";import{S as K}from"./SecondaryButton-CJEtXOOb.js";import{C as R}from"./Card-DveVSS_X.js";import{p as U}from"./px2rem-C0KbprIx.js";import{c as q}from"./cs-Dd8HC6uL.js";import{S as G}from"./SystemIconCircle-CTCiGiEB.js";import{H as J}from"./TypeLevelComponents-BVyF9T-V.js";import"./iframe-DPb-2n-i.js";import"../sb-preview/runtime.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./index-BfFTulA3.js";import"./index-Rq9y6XjC.js";import"./sparkle-BslGVtot.js";import"./SystemIcon-ByCc98-g.js";import"./Svg-CJfJ6HfB.js";import"./components-B3vWszzV.js";import"./StatusIndicator-6yjDOyZ0.js";import"./Text-CndreLNL.js";import"./mergeStyles-CM7jwvOo.js";import"./flex-BRSVrjeE.js";import"./grid-D0QC8MFa.js";import"./cornerShape-bQjISLlb.js";import"./padding-5dj7qfRs.js";import"./document-DzsVpWm5.js";import"./ExternalHyperlink-CX3UNgr-.js";import"./Hyperlink-DhkkOJwf.js";import"./external-link-CdxE1aOD.js";import"./index-BOUtKXIx.js";import"./type-Ca0CdkFB.js";import"./lerna-BNwu13h0.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./Tooltip-DoM63pz8.js";import"./useTooltip-CLC97ZjR.js";import"./getTransformFromPlacement-D0Gm-7Kz.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./useCloseOnEscape-C-OFmXbY.js";import"./Popper-CMK4Opjl.js";import"./isElementRTL-lizwOp5U.js";import"./TertiaryButton-DHIsmJZ2.js";import"./BaseButton-B_vMsMag.js";import"./Button-Cphhqpdp.js";import"./depth-oIeCmrEF.js";import"./size-CZPPovtQ.js";import"./ColorPicker-iNuv00DU.js";import"./ColorInput-c_k6gvSB.js";import"./check-small-CBwIpb4a.js";import"./index-CjRKx2l9.js";import"./check-Db6gyT_Z.js";import"./Expandable-DQ-xGTjB.js";import"./Avatar-mFLHmWTo.js";import"./chevron-up-lwnM32Mx.js";import"./Dialog-CzIOvK8o.js";import"./Popup-CaHAplYf.js";import"./x-cwMen_uh.js";import"./usePopupTarget-Cd0mDkQK.js";import"./useInitialFocus-C-EaYkef.js";import"./useReturnFocus-9Byjua6U.js";import"./useFocusRedirect-B_qVyOxn.js";import"./Breadcrumbs-BroQ9LFp.js";import"./useOverflowListItemMeasure-D8yAzd0N.js";import"./useListItemRegister-CDXaShZp.js";import"./useMount-CAK2BN3_.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-BTm-puC6.js";import"./OverflowTooltip-CzquRaWB.js";import"./useListItemRovingFocus-OaEZvxWE.js";import"./useListItemSelect-sXLNEtQw.js";import"./chevron-right-small-A7v_1Sr1.js";import"./related-actions-BQSkzjZR.js";import"./useOverflowListTarget-B-s0ikuW.js";import"./Table-ChAPMd2N.js";import"./types-DXdjelYI.js";const j=()=>e.jsxs(o,{children:[e.jsxs(k,{cs:{alignItems:"center"},children:[e.jsx(o.Shape,{cs:{width:s.md,height:s.md,borderRadius:y.full}}),e.jsx(a,{cs:{flex:1,marginInlineStart:S.add(t.sm,t.xs)},children:e.jsx(o.Header,{})})]}),e.jsx(o.Text,{})]});j.__RAW__=`import {Box, Flex} from '@workday/canvas-kit-react/layout';
import {Skeleton} from '@workday/canvas-kit-react/skeleton';
import {calc} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

export const Basic = () => {
  return (
    <Skeleton>
      <Flex cs={{alignItems: 'center'}}>
        <Skeleton.Shape
          cs={{width: system.size.md, height: system.size.md, borderRadius: system.shape.full}}
        />
        <Box cs={{flex: 1, marginInlineStart: calc.add(system.gap.sm, system.gap.xs)}}>
          <Skeleton.Header />
        </Box>
      </Flex>
      <Skeleton.Text />
    </Skeleton>
  );
};
`;const w=()=>e.jsxs(o,{children:[e.jsxs(k,{cs:{alignItems:"center"},children:[e.jsx(o.Shape,{cs:{width:s.md,height:s.md,borderRadius:y.full,backgroundColor:D}}),e.jsx(a,{cs:{flex:1,marginInlineStart:S.add(t.sm,t.xs)},children:e.jsx(o.Header,{cs:{backgroundColor:W}})})]}),e.jsx("div",{children:e.jsx(o.Text,{cs:{backgroundColor:P}})})]});w.__RAW__=`import {Box, Flex} from '@workday/canvas-kit-react/layout';
import {Skeleton} from '@workday/canvas-kit-react/skeleton';
import {calc} from '@workday/canvas-kit-styling';
import {base, system} from '@workday/canvas-tokens-web';

export const Color = () => {
  return (
    <Skeleton>
      <Flex cs={{alignItems: 'center'}}>
        <Skeleton.Shape
          cs={{
            width: system.size.md,
            height: system.size.md,
            borderRadius: system.shape.full,
            backgroundColor: base.indigo50,
          }}
        />
        <Box cs={{flex: 1, marginInlineStart: calc.add(system.gap.sm, system.gap.xs)}}>
          <Skeleton.Header cs={{backgroundColor: base.amber50}} />
        </Box>
      </Flex>
      <div>
        <Skeleton.Text cs={{backgroundColor: base.red25}} />
      </div>
    </Skeleton>
  );
};
`;const b=()=>e.jsx(o,{children:e.jsx(o.Header,{})});b.__RAW__=`import React from 'react';

import {Skeleton} from '@workday/canvas-kit-react/skeleton';

export const Header = () => {
  return (
    <Skeleton>
      <Skeleton.Header />
    </Skeleton>
  );
};
`;const v=()=>e.jsx(o,{children:e.jsx(o.Shape,{cs:{width:s.xxl,height:s.xxl,borderRadius:y.full}})});v.__RAW__=`import {Skeleton} from '@workday/canvas-kit-react/skeleton';
import {system} from '@workday/canvas-tokens-web';

export const Shape = () => {
  return (
    <Skeleton>
      <Skeleton.Shape
        cs={{width: system.size.xxl, height: system.size.xxl, borderRadius: system.shape.full}}
      />
    </Skeleton>
  );
};
`;const Q=O`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
  }
`,Y=q({base:{pointerEvents:"none",position:"absolute",top:0,left:0,width:"100%"},modifiers:{loading:{true:{animation:`${Q} 150ms ease-out forwards`}}}}),T=()=>{const[r,n]=l.useState(!0),[F,E]=l.useState("3000"),d=l.useRef(0),B=l.useRef(parseFloat(F)),I=()=>(n(!0),window.clearTimeout(d.current),d.current=window.setTimeout(()=>{n(!1)},B.current),()=>{window.clearTimeout(d.current)}),z=m=>{window.clearTimeout(d.current),n(m.target.checked)},A=m=>{E(m.currentTarget.value);const L=parseInt(m.currentTarget.value,10);L&&(B.current=L)};return l.useEffect(I,[]),e.jsxs(a,{children:[e.jsxs(a,{cs:{display:"flex",flexDirection:"column",alignItems:"flex-start",gap:t.lg,marginBlockEnd:t.xl},children:[e.jsxs(c,{orientation:"horizontalStart",children:[e.jsx(c.Label,{children:"Load Time"}),e.jsx(c.Input,{as:X,onChange:A,value:F})]}),e.jsxs(c,{orientation:"horizontalStart",children:[e.jsx(c.Label,{children:"Loading"}),e.jsx(c.Input,{as:N,checked:r,onChange:z})]}),e.jsx(K,{onClick:I,children:"Simulate Loading"})]}),e.jsx(R,{children:e.jsx(R.Body,{children:e.jsx(a,{cs:{minHeight:U(180),position:"relative"},children:r?e.jsx(a,{cs:Y({loading:r}),children:e.jsxs(o,{children:[e.jsxs(k,{cs:{alignItems:"center"},children:[e.jsx(o.Shape,{cs:{width:s.md,height:s.md,borderRadius:y.full}}),e.jsx(a,{cs:{flex:1,marginInlineStart:S.add(t.sm,t.xs)},children:e.jsx(o.Header,{})})]}),e.jsx(o.Text,{lineCount:3})]})}):e.jsxs(a,{children:[e.jsxs(k,{cs:{marginBlockEnd:S.add(t.sm,t.xs),display:"inline-flex",alignItems:"center"},children:[e.jsx(G,{icon:V}),e.jsx(J,{as:"h3",size:"small",cs:{margin:`0 0 0 ${t.sm}`},children:"Patterns"})]}),e.jsx("p",{children:"Canvas Patterns classify and document reusable solutions built to respond to common user scenarios. Following these guidelines allows us to design experiences that feel consistent and natural for users as they move between applications and ensures that our approach aligns with industry standards."})]})})})})]})};T.__RAW__=`import {keyframes} from '@emotion/react';
import React from 'react';

import {SecondaryButton} from '@workday/canvas-kit-react/button';
import {Card} from '@workday/canvas-kit-react/card';
import {Checkbox} from '@workday/canvas-kit-react/checkbox';
import {FormField} from '@workday/canvas-kit-react/form-field';
import {SystemIconCircle} from '@workday/canvas-kit-react/icon';
import {Box, Flex} from '@workday/canvas-kit-react/layout';
import {Skeleton} from '@workday/canvas-kit-react/skeleton';
import {Heading} from '@workday/canvas-kit-react/text';
import {TextInput} from '@workday/canvas-kit-react/text-input';
import {calc, createStencil, px2rem} from '@workday/canvas-kit-styling';
import {patternIcon} from '@workday/canvas-system-icons-web';
import {system} from '@workday/canvas-tokens-web';

const fadeOut = keyframes\`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
  }
\`;

const boxStencil = createStencil({
  base: {
    pointerEvents: 'none',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
  },
  modifiers: {
    loading: {
      true: {
        animation: \`\${fadeOut} 150ms ease-out forwards\`,
      },
    },
  },
});

export const Simulation = () => {
  const [loading, setLoading] = React.useState(true);
  const [loadTime, setLoadTime] = React.useState('3000');
  const timer = React.useRef(0);
  const loadTimeValue = React.useRef(parseFloat(loadTime));

  const resetTimeout = () => {
    setLoading(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setLoading(false);
    }, loadTimeValue.current);
    return () => {
      window.clearTimeout(timer.current);
    };
  };

  const onChangeLoading = (event: React.ChangeEvent<HTMLInputElement>) => {
    window.clearTimeout(timer.current);
    setLoading(event.target.checked);
  };

  const onChangeLoadTime = (event: React.ChangeEvent<HTMLInputElement>) => {
    setLoadTime(event.currentTarget.value);
    const value = parseInt(event.currentTarget.value, 10);

    if (value) {
      loadTimeValue.current = value;
    }
  };

  React.useEffect(resetTimeout, []);

  return (
    <Box>
      <Box
        cs={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: system.gap.lg,
          marginBlockEnd: system.gap.xl,
        }}
      >
        <FormField orientation="horizontalStart">
          <FormField.Label>Load Time</FormField.Label>
          <FormField.Input as={TextInput} onChange={onChangeLoadTime} value={loadTime} />
        </FormField>
        <FormField orientation="horizontalStart">
          <FormField.Label>Loading</FormField.Label>
          <FormField.Input as={Checkbox} checked={loading} onChange={onChangeLoading} />
        </FormField>
        <SecondaryButton onClick={resetTimeout}>Simulate Loading</SecondaryButton>
      </Box>
      <Card>
        <Card.Body>
          <Box cs={{minHeight: px2rem(180), position: 'relative'}}>
            {loading ? (
              <Box cs={boxStencil({loading})}>
                <Skeleton>
                  <Flex cs={{alignItems: 'center'}}>
                    <Skeleton.Shape
                      cs={{
                        width: system.size.md,
                        height: system.size.md,
                        borderRadius: system.shape.full,
                      }}
                    />
                    <Box cs={{flex: 1, marginInlineStart: calc.add(system.gap.sm, system.gap.xs)}}>
                      <Skeleton.Header />
                    </Box>
                  </Flex>
                  <Skeleton.Text lineCount={3} />
                </Skeleton>
              </Box>
            ) : (
              <Box>
                <Flex
                  cs={{
                    marginBlockEnd: calc.add(system.gap.sm, system.gap.xs),
                    display: 'inline-flex',
                    alignItems: 'center',
                  }}
                >
                  <SystemIconCircle icon={patternIcon} />
                  <Heading as="h3" size="small" cs={{margin: \`0 0 0 \${system.gap.sm}\`}}>
                    Patterns
                  </Heading>
                </Flex>
                <p>
                  Canvas Patterns classify and document reusable solutions built to respond to
                  common user scenarios. Following these guidelines allows us to design experiences
                  that feel consistent and natural for users as they move between applications and
                  ensures that our approach aligns with industry standards.
                </p>
              </Box>
            )}
          </Box>
        </Card.Body>
      </Card>
    </Box>
  );
};
`;const C=()=>e.jsx(o,{children:e.jsx(o.Text,{})});C.__RAW__=`import React from 'react';

import {Skeleton} from '@workday/canvas-kit-react/skeleton';

export const Text = () => {
  return (
    <Skeleton>
      <Skeleton.Text />
    </Skeleton>
  );
};
`;function _(r){const n={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",strong:"strong",...H(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx($,{of:ee}),`
`,e.jsx(n.h1,{id:"canvas-kit-skeleton",children:"Canvas Kit Skeleton"}),`
`,e.jsx(n.p,{children:`A Skeleton is a low-fidelity visual placeholder that represents the loading of interface elements
before they have displayed on the page. Appearing as a blank version of the incoming content, it
mitigates focus on the loading process and improves the user’s perceived load time.`}),`
`,e.jsx(n.p,{children:e.jsx(n.a,{href:"https://design.workday.com/components/indicators/skeleton-loader",rel:"nofollow",children:"> Workday Design Reference"})}),`
`,e.jsx(n.h2,{id:"installation",children:"Installation"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-sh",children:`yarn add @workday/canvas-kit-react
`})}),`
`,e.jsx(n.h2,{id:"usage",children:"Usage"}),`
`,e.jsx(n.h3,{id:"basic-example",children:"Basic Example"}),`
`,e.jsxs(n.p,{children:["Skeleton includes a container ",e.jsx(n.code,{children:"Skeleton"}),` component and the following subcomponents:
`,e.jsx(n.code,{children:"Skeleton.Header"}),", ",e.jsx(n.code,{children:"Skeleton.Text"}),", and ",e.jsx(n.code,{children:"Skeleton.Shape"}),`. Each subcomponent can be used as a
placeholder for a particular type of content.`]}),`
`,e.jsxs(n.p,{children:[`Here's an example of how you might compose Skeleton components (along with non-Skeleton components
such as `,e.jsx(n.code,{children:"Box"})," and ",e.jsx(n.code,{children:"Flex"}),`) to create a loading placeholder for a piece of content comprised of an
icon, a heading, and some text.`]}),`
`,e.jsx(i,{code:j}),`
`,e.jsx(n.p,{children:"And here's an example that simulates how that Skeleton might work in practice."}),`
`,e.jsx(i,{code:T}),`
`,e.jsxs(n.p,{children:["Press the ",e.jsx(n.strong,{children:"Simulate Loading"}),` button to simulate the loading of the content (customize the loading
time using the `,e.jsx(n.strong,{children:"Load Time"})," field), or check the ",e.jsx(n.strong,{children:"Loading"}),` check box to force the Skeleton to
display.`]}),`
`,e.jsx(n.h3,{id:"color",children:"Color"}),`
`,e.jsxs(n.p,{children:["All Skeleton subcomponents accept a ",e.jsx(n.code,{children:"backgroundColor"}),` prop which can be used to specify the color of
the subcomponent. This is generally only recommended to be used for dark or gray backgrounds to
ensure the Skeleton components are visible.`]}),`
`,e.jsx(i,{code:w}),`
`,e.jsx(n.h3,{id:"text",children:"Text"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"Skeleton.Text"}),` renders a placeholder for text content such as paragraphs. Each placeholder line has
a width of `,e.jsx(n.code,{children:"100%"})," and a fixed height of ",e.jsx(n.code,{children:"21px"}),", with the last line having a width of ",e.jsx(n.code,{children:"60%"}),` if there
are multiple lines.`]}),`
`,e.jsx(i,{code:C}),`
`,e.jsx(n.h3,{id:"header",children:"Header"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"Skeleton.Header"})," renders a placeholder for header content such as headings."]}),`
`,e.jsx(i,{code:b}),`
`,e.jsx(n.h3,{id:"shape",children:"Shape"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"Skeleton.Shape"}),` renders a placeholder for graphic elements such as icons, avatars and small images.
Set the `,e.jsx(n.code,{children:"height"}),", ",e.jsx(n.code,{children:"width"}),", and ",e.jsx(n.code,{children:"borderRadius"})," props of the ",e.jsx(n.code,{children:"Skeleton.Shape"}),` to create various
rectangular and circular shapes.`]}),`
`,e.jsx(i,{code:v}),`
`,e.jsx(n.h2,{id:"component-api",children:"Component API"}),`
`,e.jsx(M,{name:"Skeleton",fileName:"/react/"})]})}function Z(r={}){const{wrapper:n}={...H(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(_,{...r})}):_(r)}const ee={title:"Components/Indicators/Skeleton",component:o,tags:["autodocs"],parameters:{docs:{page:Z}}},p={render:j},h={render:w},x={render:b},u={render:v},g={render:T},f={render:C};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: BasicExample
}`,...p.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: ColorExample
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: HeaderExample
}`,...x.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: ShapeExample
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: SimulationExample
}`,...g.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: TextExample
}`,...f.parameters?.docs?.source}}};const Pn=["Basic","Color","Header","Shape","Simulation","Text"];export{p as Basic,h as Color,x as Header,u as Shape,g as Simulation,f as Text,Pn as __namedExportsOrder,ee as default};
