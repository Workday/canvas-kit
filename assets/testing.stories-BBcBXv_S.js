import{j as o}from"./jsx-runtime-Bu6AqWCO.js";import{e as s}from"./index-IfJi-UCQ.js";import{T as p}from"./TestCellContainer-Dd27Fs02.js";import{C as e,u as a}from"./Combobox-hbevsUY3.js";import{S as l}from"./StaticStates-AcfFnmoQ.js";import{C as d}from"./ComponentStatesTable-B9RO-Q5l.js";import{p as b}from"./px2rem-C0KbprIx.js";import"./CanvasProvider-Bm5TVIq9.js";import"./index-BOUtKXIx.js";import"./palette-C5_1-fXM.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./components-B3vWszzV.js";import"./useListItemRovingFocus-OaEZvxWE.js";import"./isElementRTL-lizwOp5U.js";import"./useListItemRegister-CDXaShZp.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./useMount-CAK2BN3_.js";import"./usePopupTarget-Cd0mDkQK.js";import"./Menu-BTm-puC6.js";import"./getTransformFromPlacement-D0Gm-7Kz.js";import"./useDisclosureModel-ySjWLcPL.js";import"./useTooltip-CLC97ZjR.js";import"./mergeStyles-CM7jwvOo.js";import"./Box-DcJw1WMC.js";import"./index-CjRKx2l9.js";import"./flex-BRSVrjeE.js";import"./grid-D0QC8MFa.js";import"./gap-BWoDSg_j.js";import"./useCloseOnEscape-C-OFmXbY.js";import"./Popper-CMK4Opjl.js";import"./Card-DveVSS_X.js";import"./Text-CndreLNL.js";import"./cornerShape-bQjISLlb.js";import"./OverflowTooltip-CzquRaWB.js";import"./useListItemSelect-sXLNEtQw.js";import"./SystemIcon-ByCc98-g.js";import"./Svg-CJfJ6HfB.js";import"./useReturnFocus-9Byjua6U.js";import"./useFocusRedirect-B_qVyOxn.js";import"./check-Db6gyT_Z.js";import"./SecondaryButton-CJEtXOOb.js";import"./BaseButton-B_vMsMag.js";import"./Button-Cphhqpdp.js";import"./chevron-right-small-A7v_1Sr1.js";import"./TextInput-ekF0EM3L.js";import"./types-DXdjelYI.js";const uo={title:"Testing/Combobox",component:e,parameters:{chromatic:{disable:!1}}},i={render:()=>o.jsxs(l,{children:[o.jsx(d,{columnProps:[{label:"Light Mode",props:{}},{label:"Dark Mode",props:{darkMode:!0}}],rowProps:[{label:"Closed",props:{visibility:"hidden"}},{label:"Opened",props:{visibility:"visible"}}],children:({visibility:n,darkMode:r,...m})=>{const t=a({initialVisibility:n});return s.useLayoutEffect(()=>{n==="visible"&&t.events.setWidth(t.state.inputRef.current.getBoundingClientRect().width)},[n,t.events,t.state.inputRef]),o.jsx(p,{darkMode:r,children:o.jsxs(e,{model:t,...m,children:[o.jsx(e.Input,{}),o.jsx(e.Menu.Popper,{children:o.jsx(e.Menu.Card,{"data-color-mode":r?"dark":void 0,children:o.jsxs(e.Menu.List,{cs:{maxHeight:b(200)},children:[o.jsx(e.Menu.Item,{className:"focus",children:"Option 1"}),o.jsx(e.Menu.Item,{children:"Option 2"}),o.jsx(e.Menu.Item,{children:"Option 3"})]})})})]})})}}),o.jsx("div",{style:{height:110}})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
