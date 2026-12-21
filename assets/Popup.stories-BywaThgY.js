import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{T as c}from"./TestCellContainer-Dd27Fs02.js";import{P as o}from"./Popup-CaHAplYf.js";import{S}from"./StaticStates-AcfFnmoQ.js";import{C as j}from"./ComponentStatesTable-B9RO-Q5l.js";import{p as D}from"./padding-5dj7qfRs.js";import{d as t}from"./depth-oIeCmrEF.js";import{p as n}from"./px2rem-C0KbprIx.js";import{u as h}from"./getTransformFromPlacement-D0Gm-7Kz.js";import{C as u}from"./CanvasProvider-Bm5TVIq9.js";import{m as T}from"./palette-C5_1-fXM.js";import{P as m}from"./PrimaryButton-BMeg0IEt.js";import"./cs-Dd8HC6uL.js";import"./shape-VKa7qdny.js";import"./index-BOUtKXIx.js";import"./components-B3vWszzV.js";import"./Card-DveVSS_X.js";import"./mergeStyles-CM7jwvOo.js";import"./Box-DcJw1WMC.js";import"./index-CjRKx2l9.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./useConstant-B_SD0x5s.js";import"./flex-BRSVrjeE.js";import"./grid-D0QC8MFa.js";import"./Text-CndreLNL.js";import"./cornerShape-bQjISLlb.js";import"./size-CZPPovtQ.js";import"./gap-BWoDSg_j.js";import"./SecondaryButton-CJEtXOOb.js";import"./BaseButton-B_vMsMag.js";import"./SystemIcon-ByCc98-g.js";import"./Svg-CJfJ6HfB.js";import"./Button-Cphhqpdp.js";import"./TertiaryButton-DHIsmJZ2.js";import"./x-cwMen_uh.js";import"./Popper-CMK4Opjl.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./isElementRTL-lizwOp5U.js";import"./usePopupTarget-Cd0mDkQK.js";import"./useDisclosureModel-ySjWLcPL.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";const Ie={title:"Testing/Popups/Popup",component:o,parameters:{chromatic:{disable:!1}}},a={render:()=>e.jsx(S,{children:e.jsx(j,{rowProps:[{label:"Default",props:{}},{label:"On Close",props:{hasCloseIcon:!0}},{label:"With Heading",props:{heading:"Delete Item"}},{label:"With zero padding",props:{heading:"Delete Item",hasCloseIcon:!0,cs:{padding:"0"}}},{label:"With small padding",props:{heading:"Delete Item",hasCloseIcon:!0,cs:{padding:D.md}}},{label:"With no depth",props:{heading:"Delete Item",hasCloseIcon:!0,cs:{boxShadow:"none"}}},{label:"With depth value set to 1",props:{heading:"Delete Item",hasCloseIcon:!0,cs:{boxShadow:t[1]}}},{label:"With depth value set to 2",props:{heading:"Delete Item",hasCloseIcon:!0,cs:{boxShadow:t[2]}}},{label:"With depth value set to 3",props:{heading:"Delete Item",hasCloseIcon:!0,cs:{boxShadow:t[3]}}},{label:"With depth value set to 4",props:{heading:"Delete Item",hasCloseIcon:!0,cs:{boxShadow:t[4]}}},{label:"With depth value set to 5",props:{heading:"Delete Item",hasCloseIcon:!0,cs:{boxShadow:t[5]}}},{label:"With depth value set to 6",props:{heading:"Delete Item",hasCloseIcon:!0,cs:{boxShadow:t[6]}}},{label:"With custom width",props:{heading:"Delete Item",hasCloseIcon:!0,cs:{width:n(300)}}},{label:"With small close icon",props:{heading:"Delete Item",hasCloseIcon:!0,cs:{width:n(300)},closeIconSize:"small"}}],columnProps:[{label:"Light Mode",props:{}},{label:"Dark Mode",props:{darkMode:!0}}],children:({heading:s,hasCloseIcon:r,closeIconSize:g,cs:x,darkMode:C,...P})=>e.jsx(c,{darkMode:C,children:e.jsxs(o.Card,{cs:[{animation:"none"},x],...P,children:[r?e.jsx(o.CloseIcon,{"aria-label":"",size:g}):null,s?e.jsx(o.Heading,{children:s}):null,e.jsx(o.Body,{children:"Your workbook was successfully processed."})]})})})})},I=({darkMode:s})=>{const r=h({initialVisibility:"visible"});return e.jsx(c,{darkMode:s,children:e.jsx(u,{dir:"rtl",children:e.jsxs(o,{model:r,children:[e.jsx(o.Target,{cs:{display:"none"}}),e.jsx(o.Popper,{children:e.jsxs(o.Card,{cs:{animation:"none",width:n(300)},"data-color-mode":s?"dark":void 0,children:[e.jsx(o.CloseIcon,{"aria-label":""}),e.jsx(o.Heading,{children:"למחוק פריט"}),e.jsx(o.Body,{children:"האם ברצונך למחוק פריט זה"})]})})]})})})},p={render:()=>e.jsx(I,{})},l={render:()=>e.jsx(I,{darkMode:!0})},b=({darkMode:s})=>{const r=h({initialVisibility:"visible"});return e.jsx(c,{darkMode:s,children:e.jsx(u,{theme:{canvas:{palette:{primary:{main:T}}}},children:e.jsxs(o,{model:r,children:[e.jsx(o.Target,{as:m,children:"Primary Button"}),e.jsx(o.Popper,{children:e.jsxs(o.Card,{cs:{animation:"none",width:n(300)},"data-color-mode":s?"dark":void 0,children:[e.jsx(o.CloseIcon,{"aria-label":""}),e.jsx(o.Heading,{children:"Title"}),e.jsx(o.Body,{children:"Body"}),e.jsx(m,{children:"Primary Button"})]})})]})})})},i={render:()=>e.jsx(b,{})},d={render:()=>e.jsx(b,{darkMode:!0})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <StaticStates>
      <ComponentStatesTable rowProps={[{
      label: 'Default',
      props: {}
    }, {
      label: 'On Close',
      props: {
        hasCloseIcon: true
      }
    }, {
      label: 'With Heading',
      props: {
        heading: 'Delete Item'
      }
    }, {
      label: 'With zero padding',
      props: {
        heading: 'Delete Item',
        hasCloseIcon: true,
        cs: {
          padding: '0'
        }
      }
    }, {
      label: 'With small padding',
      props: {
        heading: 'Delete Item',
        hasCloseIcon: true,
        cs: {
          padding: system.padding.md
        }
      }
    }, {
      label: 'With no depth',
      props: {
        heading: 'Delete Item',
        hasCloseIcon: true,
        cs: {
          boxShadow: 'none'
        }
      }
    }, {
      label: 'With depth value set to 1',
      props: {
        heading: 'Delete Item',
        hasCloseIcon: true,
        cs: {
          boxShadow: system.depth[1]
        }
      }
    }, {
      label: 'With depth value set to 2',
      props: {
        heading: 'Delete Item',
        hasCloseIcon: true,
        cs: {
          boxShadow: system.depth[2]
        }
      }
    }, {
      label: 'With depth value set to 3',
      props: {
        heading: 'Delete Item',
        hasCloseIcon: true,
        cs: {
          boxShadow: system.depth[3]
        }
      }
    }, {
      label: 'With depth value set to 4',
      props: {
        heading: 'Delete Item',
        hasCloseIcon: true,
        cs: {
          boxShadow: system.depth[4]
        }
      }
    }, {
      label: 'With depth value set to 5',
      props: {
        heading: 'Delete Item',
        hasCloseIcon: true,
        cs: {
          boxShadow: system.depth[5]
        }
      }
    }, {
      label: 'With depth value set to 6',
      props: {
        heading: 'Delete Item',
        hasCloseIcon: true,
        cs: {
          boxShadow: system.depth[6]
        }
      }
    }, {
      label: 'With custom width',
      props: {
        heading: 'Delete Item',
        hasCloseIcon: true,
        cs: {
          width: px2rem(300)
        }
      }
    }, {
      label: 'With small close icon',
      props: {
        heading: 'Delete Item',
        hasCloseIcon: true,
        cs: {
          width: px2rem(300)
        },
        closeIconSize: 'small'
      }
    }]} columnProps={[{
      label: 'Light Mode',
      props: {}
    }, {
      label: 'Dark Mode',
      props: {
        darkMode: true
      }
    }]}>
        {({
        heading,
        hasCloseIcon,
        closeIconSize,
        cs,
        darkMode,
        ...props
      }) => <TestCellContainer darkMode={darkMode}>
            <Popup.Card cs={[{
          animation: 'none'
        }, cs]} {...props}>
              {hasCloseIcon ? <Popup.CloseIcon aria-label="" size={closeIconSize} /> : null}
              {heading ? <Popup.Heading>{heading}</Popup.Heading> : null}
              <Popup.Body>Your workbook was successfully processed.</Popup.Body>
            </Popup.Card>
          </TestCellContainer>}
      </ComponentStatesTable>
    </StaticStates>
}`,...a.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <PopupRTLTest />
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <PopupRTLTest darkMode />
}`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <PopupThemedTest />
}`,...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <PopupThemedTest darkMode />
}`,...d.parameters?.docs?.source}}};const be=["PopupStates","PopupRTL","PopupRTLInDarkMode","PopupThemed","PopupThemedInDarkMode"];export{p as PopupRTL,l as PopupRTLInDarkMode,a as PopupStates,i as PopupThemed,d as PopupThemedInDarkMode,be as __namedExportsOrder,Ie as default};
