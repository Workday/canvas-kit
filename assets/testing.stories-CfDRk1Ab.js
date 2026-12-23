import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{T as u}from"./TestCellContainer-DxrgKEnH.js";import{S as r,u as S}from"./Select-MFFZBvkg.js";import{S as b}from"./StaticStates-C_k2AB2a.js";import{C as v}from"./ComponentStatesTable-BJxE4d7i.js";import{p as x}from"./permutateProps-CtMwpv-x.js";import{E as s}from"./types-DXdjelYI.js";import{F as i}from"./FormField-BQ4Z2W2J.js";import{p as h}from"./px2rem-C0KbprIx.js";import{a as j}from"./cs-Dd8HC6uL.js";import"./CanvasProvider-c2BPZ9qm.js";import"./index-BOUtKXIx.js";import"./palette-C5_1-fXM.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./components-RKAKTu-n.js";import"./models-CHTjB2ql.js";import"./Combobox-wQnz7Fh5.js";import"./useListItemRovingFocus-Cfi2Nstv.js";import"./isElementRTL-lizwOp5U.js";import"./useListItemRegister-B8I2ZRXX.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./useMount-CAK2BN3_.js";import"./usePopupTarget-nA7R1HZy.js";import"./Menu-YgjysiRx.js";import"./getTransformFromPlacement-BCTotoVu.js";import"./useDisclosureModel-ySjWLcPL.js";import"./useTooltip-DKDD0uGM.js";import"./mergeStyles-BnWWTFNq.js";import"./Box-BCoC-v30.js";import"./index-J-LHz1mZ.js";import"./flex-DqxAu2BL.js";import"./grid-BOUhpstp.js";import"./gap-BWoDSg_j.js";import"./useCloseOnEscape-iIa1eIpa.js";import"./Popper-BqYJjvcq.js";import"./Card-CfJjQrDN.js";import"./Text-CMBdxoI4.js";import"./cornerShape-EDRPZOzF.js";import"./OverflowTooltip-D9W3UZ0y.js";import"./useListItemSelect-GWXeP4tt.js";import"./SystemIcon-BMoVjns7.js";import"./Svg-Cy_YpL17.js";import"./useReturnFocus-CjpqtScl.js";import"./useFocusRedirect-D-Ei1gg_.js";import"./check-Cl2_T5pt.js";import"./SecondaryButton-CX0OggPO.js";import"./BaseButton-Dd1qvSQB.js";import"./Button-CYVjs8LF.js";import"./chevron-right-small-iNJ6SysK.js";import"./TextInput-C4MA9TIv.js";import"./useComboboxInputConstrained-DGP8yhAa.js";import"./InputGroup-UCp9Hnnw.js";import"./x-small-BkY1o1Cs.js";import"./size-DcaoVaup.js";import"./TertiaryButton-Cs1n3Wv1.js";import"./bundle.esm-C4XAbbi1.js";import"./chevron-up-small-DDvd7I7C.js";import"./chevron-down-small-C0Hc1QWf.js";const Le={title:"Testing/Inputs/Select",component:r,parameters:{chromatic:{disable:!1}}},n=[{id:"E-mail",data:{textValue:"foo"}},{id:"Phone"},{id:"Fax (disabled)",disabled:!0},{id:"Mail"},{id:"Mobile Phone"},{id:"The Ontologically Anthropocentric Sensory Immersive Simulation",disabled:!1}],C=n.filter(t=>t.disabled===!0).map(t=>t.id),d=({theme:t})=>{const l=S({items:n,nonInteractiveIds:C});return e.jsx(b,{theme:t,children:e.jsx(v,{rowProps:[{label:"Default",props:{}},{label:"Caution",props:{error:s.Caution}},{label:"Error",props:{error:s.Error}},{label:"Default (Dark Mode)",props:{darkMode:!0}},{label:"Caution (Dark Mode)",props:{error:s.Caution,darkMode:!0}},{label:"Error (Dark Mode)",props:{error:s.Error,darkMode:!0}}],columnProps:x({className:[{label:"Default",value:""},{label:"Hover",value:"hover"},{label:"Focus",value:"focus"},{label:"Focus Hover",value:"focus hover"},{label:"Active",value:"active"},{label:"Active Hover",value:"active hover"}],disabled:[{label:"",value:!1},{label:"Disabled",value:!0}]},o=>!o.disabled||!o.className||o.className==="hover"),children:({darkMode:o,...p})=>e.jsx(u,{darkMode:o,children:e.jsxs(i,{children:[e.jsx(i.Label,{children:"Contact"}),e.jsxs(r,{model:l,children:[e.jsx(i.Input,{as:r.Input,...p,id:"contact-select"}),e.jsx(r.Popper,{children:e.jsx(r.Card,{cs:{maxHeight:h(200)},children:l.state.items.length>0&&e.jsx(r.List,{children:a=>e.jsx(r.Item,{"aria-disabled":a.disabled?a.disabled:void 0,children:a.id})})})})]})]})})})})},c=()=>e.jsxs(b,{children:[e.jsx(u,{children:e.jsx(r,{items:n,children:e.jsx(r.Input,{disabled:!0,"aria-label":"Contact"})})}),e.jsx(u,{darkMode:!0,children:e.jsx(r,{items:n,children:e.jsx(r.Input,{disabled:!0,"aria-label":"Contact"})})})]});j({"--cnvs-brand-primary-base":"purple","--cnvs-brand-primary-accent":"turquoise","--cnvs-brand-focus":"turquoise","--cnvs-brand-alert-inner":"coral","--cnvs-brand-error-inner":"crimson","--cnvs-brand-success-base":"aquamarine","--cnvs-brand-neutral-base":"gray"});const f=({darkMode:t,className:l,...o})=>{const p=S({items:n,nonInteractiveIds:C,initialVisibility:"visible"});return e.jsx(u,{darkMode:t,children:e.jsxs(i,{children:[e.jsx(i.Label,{children:"Contact"}),e.jsxs(r,{model:p,children:[e.jsx(i.Input,{as:r.Input,...o}),e.jsx(r.Popper,{children:e.jsx(r.Card,{cs:{maxHeight:h(200)},className:l,"data-color-mode":t?"dark":void 0,children:!!p.state.items.length&&e.jsx(r.List,{children:a=>e.jsx(r.Item,{"aria-disabled":a.disabled?a.disabled:void 0,children:a.id})})})})]})]})})},m=t=>e.jsx("div",{style:{height:400},children:e.jsx(b,{children:e.jsx(v,{rowProps:[{label:"Light Mode",props:{}}],columnProps:[{label:"Default",props:{}},{label:"Caution",props:{error:s.Caution}},{label:"Error",props:{error:s.Error}}],children:l=>e.jsx(f,{...l,className:t.className})})})});d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`({
  theme
}: {
  theme?: PartialEmotionCanvasTheme;
}) => {
  const model = useSelectModel({
    items: options,
    nonInteractiveIds: disabledItems
  });
  return <StaticStates theme={theme}>
      <ComponentStatesTable rowProps={[{
      label: 'Default',
      props: {}
    }, {
      label: 'Caution',
      props: {
        error: ErrorType.Caution
      }
    }, {
      label: 'Error',
      props: {
        error: ErrorType.Error
      }
    }, {
      label: 'Default (Dark Mode)',
      props: {
        darkMode: true
      }
    }, {
      label: 'Caution (Dark Mode)',
      props: {
        error: ErrorType.Caution,
        darkMode: true
      }
    }, {
      label: 'Error (Dark Mode)',
      props: {
        error: ErrorType.Error,
        darkMode: true
      }
    }]} columnProps={permutateProps({
      className: [{
        label: 'Default',
        value: ''
      }, {
        label: 'Hover',
        value: 'hover'
      }, {
        label: 'Focus',
        value: 'focus'
      }, {
        label: 'Focus Hover',
        value: 'focus hover'
      }, {
        label: 'Active',
        value: 'active'
      }, {
        label: 'Active Hover',
        value: 'active hover'
      }],
      disabled: [{
        label: '',
        value: false
      }, {
        label: 'Disabled',
        value: true
      }]
    }, props => {
      return !props.disabled || !props.className || props.className === 'hover';
    })}>
        {({
        darkMode,
        ...props
      }) => <TestCellContainer darkMode={darkMode}>
            <FormField>
              <FormField.Label>Contact</FormField.Label>
              <Select model={model}>
                <FormField.Input as={Select.Input} {...props} id="contact-select" />
                <Select.Popper>
                  <Select.Card cs={{
                maxHeight: px2rem(200)
              }}>
                    {model.state.items.length > 0 && <Select.List>
                        {item => {
                    return <Select.Item aria-disabled={item.disabled ? item.disabled : undefined}>
                              {item.id}
                            </Select.Item>;
                  }}
                      </Select.List>}
                  </Select.Card>
                </Select.Popper>
              </Select>
            </FormField>
          </TestCellContainer>}
      </ComponentStatesTable>
    </StaticStates>;
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => <StaticStates>
    <TestCellContainer>
      <Select items={options}>
        <Select.Input disabled aria-label="Contact" />
      </Select>
    </TestCellContainer>
    <TestCellContainer darkMode>
      <Select items={options}>
        <Select.Input disabled aria-label="Contact" />
      </Select>
    </TestCellContainer>
  </StaticStates>`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(selectProps: {
  className?: React.HTMLAttributes<HTMLDivElement>['className'];
}) => <div style={{
  height: 400
}}>
    <StaticStates>
      <ComponentStatesTable rowProps={[{
      label: 'Light Mode',
      props: {}
    }]} columnProps={[{
      label: 'Default',
      props: {}
    }, {
      label: 'Caution',
      props: {
        error: ErrorType.Caution
      }
    }, {
      label: 'Error',
      props: {
        error: ErrorType.Error
      }
    }]}>
        {props => <SelectOpenMenuCell {...props} className={selectProps.className} />}
      </ComponentStatesTable>
    </StaticStates>
  </div>`,...m.parameters?.docs?.source}}};const Ne=["SelectStates","StandaloneDisabledSelect","SelectOpenMenuStates"];export{m as SelectOpenMenuStates,d as SelectStates,c as StandaloneDisabledSelect,Ne as __namedExportsOrder,Le as default};
