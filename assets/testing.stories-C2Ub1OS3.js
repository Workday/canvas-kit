import{j as o}from"./jsx-runtime-Bu6AqWCO.js";import{e as s}from"./index-IfJi-UCQ.js";import{T as p}from"./TestCellContainer-XV7M9WNb.js";import{C as e,u as a}from"./Combobox-iRmH0PFQ.js";import{S as l}from"./StaticStates-BWkD3mMq.js";import{C as d}from"./ComponentStatesTable-BpSk-Myc.js";import{p as b}from"./px2rem-C0KbprIx.js";import"./CanvasProvider-i7ssEfjV.js";import"./index-BOUtKXIx.js";import"./palette-Cq_qhp9M.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./components-DVWFiYX9.js";import"./useListItemRovingFocus-_TtBRh9w.js";import"./isElementRTL-lizwOp5U.js";import"./useListItemRegister-wYhRpv_B.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./useMount-CAK2BN3_.js";import"./usePopupTarget-DiJRwjX0.js";import"./Menu-USVM6ioV.js";import"./getTransformFromPlacement-CzfDbuzk.js";import"./useDisclosureModel-ySjWLcPL.js";import"./useTooltip-zhalwtHX.js";import"./mergeStyles-5gv1PMUZ.js";import"./Box-B_4akQ8l.js";import"./index-J-LHz1mZ.js";import"./flex-CpiPB0UP.js";import"./grid-BuW9frld.js";import"./gap-BWoDSg_j.js";import"./useCloseOnEscape-D25Ictg_.js";import"./Popper-BzLEch7y.js";import"./Card-AJl-J00L.js";import"./Text-BexWHLUP.js";import"./cornerShape-CzQELUvv.js";import"./OverflowTooltip-Dz1SQqm3.js";import"./useListItemSelect-BnE9OdlE.js";import"./SystemIcon-CeSkm7XN.js";import"./Svg-C4oDspiZ.js";import"./useReturnFocus-BZ3R4l7G.js";import"./useFocusRedirect-8qwPTg7c.js";import"./check-QC8iFsXl.js";import"./SecondaryButton-BIk1HXBl.js";import"./BaseButton-Dfy8SrRU.js";import"./Button-DMyY4YCV.js";import"./chevron-right-small-DVXOOI1w.js";import"./TextInput-He-IDpyR.js";import"./types-DXdjelYI.js";const uo={title:"Testing/Combobox",component:e,parameters:{chromatic:{disable:!1}}},i={render:()=>o.jsxs(l,{children:[o.jsx(d,{columnProps:[{label:"Light Mode",props:{}},{label:"Dark Mode",props:{darkMode:!0}}],rowProps:[{label:"Closed",props:{visibility:"hidden"}},{label:"Opened",props:{visibility:"visible"}}],children:({visibility:n,darkMode:r,...m})=>{const t=a({initialVisibility:n});return s.useLayoutEffect(()=>{n==="visible"&&t.events.setWidth(t.state.inputRef.current.getBoundingClientRect().width)},[n,t.events,t.state.inputRef]),o.jsx(p,{darkMode:r,children:o.jsxs(e,{model:t,...m,children:[o.jsx(e.Input,{}),o.jsx(e.Menu.Popper,{children:o.jsx(e.Menu.Card,{"data-color-mode":r?"dark":void 0,children:o.jsxs(e.Menu.List,{cs:{maxHeight:b(200)},children:[o.jsx(e.Menu.Item,{className:"focus",children:"Option 1"}),o.jsx(e.Menu.Item,{children:"Option 2"}),o.jsx(e.Menu.Item,{children:"Option 3"})]})})})]})})}}),o.jsx("div",{style:{height:110}})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <StaticStates>
        <ComponentStatesTable columnProps={[{
        label: 'Light Mode',
        props: {}
      }, {
        label: 'Dark Mode',
        props: {
          darkMode: true
        }
      }]} rowProps={[{
        label: 'Closed',
        props: {
          visibility: 'hidden'
        }
      }, {
        label: 'Opened',
        props: {
          visibility: 'visible'
        }
      }]}>
          {({
          visibility,
          darkMode,
          ...props
        }) => {
          // Do this work to make the test look correct

          const model = useComboboxModel({
            initialVisibility: visibility
          });
          React.useLayoutEffect(() => {
            if (visibility === 'visible') {
              model.events.setWidth(model.state.inputRef.current.getBoundingClientRect().width);
            }
          }, [visibility, model.events, model.state.inputRef]);
          return <TestCellContainer darkMode={darkMode}>
                <Combobox model={model} {...props}>
                  <Combobox.Input />
                  <Combobox.Menu.Popper>
                    {/* Portaled under \`body\`, so set the color mode on the card itself */}
                    <Combobox.Menu.Card data-color-mode={darkMode ? 'dark' : undefined}>
                      <Combobox.Menu.List cs={{
                    maxHeight: px2rem(200)
                  }}>
                        <Combobox.Menu.Item className="focus">Option 1</Combobox.Menu.Item>
                        <Combobox.Menu.Item>Option 2</Combobox.Menu.Item>
                        <Combobox.Menu.Item>Option 3</Combobox.Menu.Item>
                      </Combobox.Menu.List>
                    </Combobox.Menu.Card>
                  </Combobox.Menu.Popper>
                </Combobox>
              </TestCellContainer>;
        }}
        </ComponentStatesTable>
        <div style={{
        height: 110
      }} /* Leave room for the menu */ />
      </StaticStates>;
  }
}`,...i.parameters?.docs?.source}}};const co=["ComboboxStates"];export{i as ComboboxStates,co as __namedExportsOrder,uo as default};
