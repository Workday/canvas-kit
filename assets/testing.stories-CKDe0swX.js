import{j as o}from"./jsx-runtime-Bu6AqWCO.js";import{e as s}from"./index-IfJi-UCQ.js";import{C as t,u as p}from"./Combobox-B5VjBApl.js";import{S as n}from"./StaticStates-BJ9wWnWT.js";import{C as l}from"./ComponentStatesTable-BcQsrXkC.js";import{p as a}from"./px2rem-C0KbprIx.js";import"./components-CwyINMEP.js";import"./useListItemRovingFocus-fl6HtLny.js";import"./isElementRTL-lizwOp5U.js";import"./useListItemRegister-BGbyU1tp.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./useMount-CAK2BN3_.js";import"./usePopupTarget-BVExnTOy.js";import"./Menu-DPRBVEIe.js";import"./getTransformFromPlacement-DubsjXWs.js";import"./CanvasProvider-Co91CLf8.js";import"./index-C_4iH04t.js";import"./index-B2Oi_uCO.js";import"./cs-CmRirKzJ.js";import"./emotion-element-699e6908.browser.esm-CCgPGf3R.js";import"./useDisclosureModel-ySjWLcPL.js";import"./useTooltip-XSZgkdWw.js";import"./mergeStyles-BWaZJGGr.js";import"./Box-BhlE3vqR.js";import"./index-DWHOiqdi.js";import"./flex-DqUulE2S.js";import"./grid-Dx0yIQLt.js";import"./useCloseOnEscape-B0fQWQwR.js";import"./Popper-gAZrwB4b.js";import"./Card-L_cHaqpD.js";import"./Text-BzuFhB2k.js";import"./cornerShape-_riHsJCy.js";import"./OverflowTooltip-mduYYo1x.js";import"./useListItemSelect-DQGtE6Qe.js";import"./SystemIcon-DQ7Xa4GH.js";import"./Svg-BQvwG8v0.js";import"./types-wqmYQQWa.js";import"./useReturnFocus-D0dLvevN.js";import"./useFocusRedirect-CH0H2QHN.js";import"./check-Ds6vsrAM.js";import"./SecondaryButton-kAdHYKxu.js";import"./BaseButton-RuYUJNBx.js";import"./Button-DSEzIhkQ.js";import"./chevron-right-small-Ng-H0z5q.js";import"./TextInput-I92n0shy.js";import"./types-DXdjelYI.js";const po={title:"Testing/Combobox",component:t,parameters:{chromatic:{disable:!1}}},i={render:()=>o.jsxs(n,{children:[o.jsx(l,{columnProps:[{label:"Default",props:{}}],rowProps:[{label:"Closed",props:{visibility:"hidden"}},{label:"Opened",props:{visibility:"visible"}}],children:({visibility:r,...m})=>{const e=p({initialVisibility:r});return s.useLayoutEffect(()=>{r==="visible"&&e.events.setWidth(e.state.inputRef.current.getBoundingClientRect().width)},[r,e.events,e.state.inputRef]),o.jsxs(t,{model:e,...m,children:[o.jsx(t.Input,{}),o.jsx(t.Menu.Popper,{children:o.jsx(t.Menu.Card,{children:o.jsxs(t.Menu.List,{cs:{maxHeight:a(200)},children:[o.jsx(t.Menu.Item,{className:"focus",children:"Option 1"}),o.jsx(t.Menu.Item,{children:"Option 2"}),o.jsx(t.Menu.Item,{children:"Option 3"})]})})})]})}}),o.jsx("div",{style:{height:110}})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <StaticStates>
        <ComponentStatesTable columnProps={[{
        label: 'Default',
        props: {}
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
          return <Combobox model={model} {...props}>
                <Combobox.Input />
                <Combobox.Menu.Popper>
                  <Combobox.Menu.Card>
                    <Combobox.Menu.List cs={{
                  maxHeight: px2rem(200)
                }}>
                      <Combobox.Menu.Item className="focus">Option 1</Combobox.Menu.Item>
                      <Combobox.Menu.Item>Option 2</Combobox.Menu.Item>
                      <Combobox.Menu.Item>Option 3</Combobox.Menu.Item>
                    </Combobox.Menu.List>
                  </Combobox.Menu.Card>
                </Combobox.Menu.Popper>
              </Combobox>;
        }}
        </ComponentStatesTable>
        <div style={{
        height: 110
      }} /* Leave room for the menu */ />
      </StaticStates>;
  }
}`,...i.parameters?.docs?.source}}};const no=["ComboboxStates"];export{i as ComboboxStates,no as __namedExportsOrder,po as default};
