import{j as o}from"./jsx-runtime-Bu6AqWCO.js";import{e as s}from"./index-IfJi-UCQ.js";import{T as p}from"./TestCellContainer-DxrgKEnH.js";import{C as e,u as a}from"./Combobox-wQnz7Fh5.js";import{S as l}from"./StaticStates-C_k2AB2a.js";import{C as d}from"./ComponentStatesTable-BJxE4d7i.js";import{p as b}from"./px2rem-C0KbprIx.js";import"./CanvasProvider-c2BPZ9qm.js";import"./index-BOUtKXIx.js";import"./palette-C5_1-fXM.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./components-RKAKTu-n.js";import"./useListItemRovingFocus-Cfi2Nstv.js";import"./isElementRTL-lizwOp5U.js";import"./useListItemRegister-B8I2ZRXX.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./useMount-CAK2BN3_.js";import"./usePopupTarget-nA7R1HZy.js";import"./Menu-YgjysiRx.js";import"./getTransformFromPlacement-BCTotoVu.js";import"./useDisclosureModel-ySjWLcPL.js";import"./useTooltip-DKDD0uGM.js";import"./mergeStyles-BnWWTFNq.js";import"./Box-BCoC-v30.js";import"./index-J-LHz1mZ.js";import"./flex-DqxAu2BL.js";import"./grid-BOUhpstp.js";import"./gap-BWoDSg_j.js";import"./useCloseOnEscape-iIa1eIpa.js";import"./Popper-BqYJjvcq.js";import"./Card-CfJjQrDN.js";import"./Text-CMBdxoI4.js";import"./cornerShape-EDRPZOzF.js";import"./OverflowTooltip-D9W3UZ0y.js";import"./useListItemSelect-GWXeP4tt.js";import"./SystemIcon-BMoVjns7.js";import"./Svg-Cy_YpL17.js";import"./useReturnFocus-CjpqtScl.js";import"./useFocusRedirect-D-Ei1gg_.js";import"./check-Cl2_T5pt.js";import"./SecondaryButton-CX0OggPO.js";import"./BaseButton-Dd1qvSQB.js";import"./Button-CYVjs8LF.js";import"./chevron-right-small-iNJ6SysK.js";import"./TextInput-C4MA9TIv.js";import"./types-DXdjelYI.js";const uo={title:"Testing/Combobox",component:e,parameters:{chromatic:{disable:!1}}},i={render:()=>o.jsxs(l,{children:[o.jsx(d,{columnProps:[{label:"Light Mode",props:{}},{label:"Dark Mode",props:{darkMode:!0}}],rowProps:[{label:"Closed",props:{visibility:"hidden"}},{label:"Opened",props:{visibility:"visible"}}],children:({visibility:n,darkMode:r,...m})=>{const t=a({initialVisibility:n});return s.useLayoutEffect(()=>{n==="visible"&&t.events.setWidth(t.state.inputRef.current.getBoundingClientRect().width)},[n,t.events,t.state.inputRef]),o.jsx(p,{darkMode:r,children:o.jsxs(e,{model:t,...m,children:[o.jsx(e.Input,{}),o.jsx(e.Menu.Popper,{children:o.jsx(e.Menu.Card,{"data-color-mode":r?"dark":void 0,children:o.jsxs(e.Menu.List,{cs:{maxHeight:b(200)},children:[o.jsx(e.Menu.Item,{className:"focus",children:"Option 1"}),o.jsx(e.Menu.Item,{children:"Option 2"}),o.jsx(e.Menu.Item,{children:"Option 3"})]})})})]})})}}),o.jsx("div",{style:{height:110}})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
