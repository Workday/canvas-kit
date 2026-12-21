import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{c as R}from"./customThemes-BUyIKQ-L.js";import{T as b}from"./TestCellContainer-Dd27Fs02.js";import{R as r}from"./RadioGroup-ChccZlqC.js";import{S as m}from"./StaticStates-AcfFnmoQ.js";import{C as p}from"./ComponentStatesTable-B9RO-Q5l.js";import{p as t}from"./permutateProps-CtMwpv-x.js";import{F as a}from"./FormFieldGroup-Bn3i3r1W.js";import{b as j}from"./cs-Dd8HC6uL.js";import{g}from"./gap-BWoDSg_j.js";import"./palette-C5_1-fXM.js";import"./CanvasProvider-Bm5TVIq9.js";import"./index-BOUtKXIx.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./components-B3vWszzV.js";import"./Flex-CxY4zsFI.js";import"./index-CjRKx2l9.js";import"./Box-DcJw1WMC.js";import"./useConstant-B_SD0x5s.js";import"./flex-BRSVrjeE.js";import"./mergeStyles-CM7jwvOo.js";import"./grid-D0QC8MFa.js";import"./models-CHTjB2ql.js";import"./Text-CndreLNL.js";import"./cornerShape-bQjISLlb.js";import"./FormField-BRWdGMm6.js";import"./useUniqueId-BoA5684E.js";const v="Helpful text goes here.",h="error-desc-id",Y={title:"Testing/Preview/Radio",component:r,parameters:{chromatic:{disable:!1}}},n=e.jsxs(a.List,{as:r,name:"contact",value:"email",children:[e.jsx(a.Input,{as:r.RadioButton,id:"1",value:"email",children:"Email"}),e.jsx(a.Input,{as:r.RadioButton,id:"2",value:"phone",children:"Phone"}),e.jsx(a.Input,{as:r.RadioButton,id:"3",disabled:!0,value:"fax",children:"Fax (disabled)"}),e.jsx(a.Input,{as:r.RadioButton,id:"4",value:"mail",children:'"Mail (US Postal Service aka USPS), a longer than normal label"'})]}),x=({darkMode:o})=>e.jsxs("div",{children:[e.jsx(m,{children:e.jsx(p,{rowProps:t({checked:[{value:!0,label:"Checked"},{value:!1,label:"Unchecked"}]}),columnProps:t({className:[{label:"Default",value:""},{label:"Hover",value:"hover"},{label:"Focus",value:"focus"},{label:"Focus Hover",value:"focus hover"},{label:"Active",value:"active"},{label:"Active Hover",value:"active hover"}],disabled:[{label:"",value:!1},{label:"Disabled",value:!0}]},l=>!(l.disabled&&!["","hover"].includes(l.className))),children:l=>e.jsx(b,{darkMode:o,children:e.jsxs(r,{children:[e.jsx(r.RadioButton,{disabled:l.disabled,...l,children:"Email"}),e.jsx(r.RadioButton,{disabled:l.disabled,...l,children:"Phone"})]})})})}),e.jsx("h3",{children:"Radio Group"}),e.jsx(m,{children:e.jsx(p,{rowProps:t({error:[{value:void 0,label:"No Error"},{value:"caution",label:"Caution"},{value:"error",label:"Error"}]}),columnProps:[{label:"Horizontal Start",props:{label:"Contact",labelPosition:"horizontalStart"}},{label:"Top Label",props:{label:"Contact",labelPosition:"vertical"}},{label:"Horizontal End",props:{label:"Contact",labelPosition:"horizontalEnd"}}],children:l=>e.jsx(b,{darkMode:o,children:e.jsxs(a,{id:h,orientation:l.labelPosition,error:l.error,children:[e.jsx(a.Label,{children:l.label}),e.jsxs(a.Field,{children:[n,e.jsx(a.Hint,{children:typeof l.error<"u"?v:void 0})]})]})})})}),e.jsx("h3",{children:"Radio Group (grow)"}),e.jsx(m,{children:e.jsx(p,{rowProps:t({error:[{value:void 0,label:"No Error"},{value:"caution",label:"Caution"},{value:"error",label:"Error"}]}),columnProps:[{label:"Grow",props:{label:"Contact",grow:!0}}],children:l=>e.jsx(b,{darkMode:o,children:e.jsxs(a,{id:h,orientation:"vertical",error:l.error,children:[e.jsx(a.Label,{children:l.label}),e.jsxs(a.Field,{children:[n,e.jsx(a.Hint,{children:typeof l.error<"u"?v:void 0})]})]})})})}),!o&&e.jsxs(e.Fragment,{children:[e.jsx("h3",{children:"RadioGroup (wrapping)"}),e.jsxs("div",{style:{maxWidth:480,display:"flex",flexDirection:"column",gap:j(g.lg)},children:[e.jsxs(a,{orientation:"horizontalStart",children:[e.jsx(a.Label,{children:"Really long label. Really long label. Really long label. Really long label. Really long label. Really long label."}),e.jsx(a.Field,{children:n})]}),e.jsxs(a,{children:[e.jsx(a.Label,{children:"Really long label. Really long label. Really long label. Really long label. Really long label. Really long label. Really long label. Really long label. Really long label. Really long label. Really long label. Really long label. Really long label. Really long label. Really long label. Really long label. Really long label. Really long label. Really long label. Really long label. Really long label. Really long label. Really long label. Really long label. Really long label. Really long label."}),e.jsx(a.Field,{children:n})]})]})]})]}),s={render:()=>e.jsx(x,{})},d={render:()=>e.jsx(x,{darkMode:!0})},i={render:()=>e.jsx("div",{children:e.jsx(m,{children:e.jsx(p,{rowProps:t({checked:[{value:!0,label:"Checked"},{value:!1,label:"Unchecked"}]}),columnProps:t({className:[{label:"Default",value:""},{label:"Hover",value:"hover"},{label:"Focus",value:"focus"},{label:"Focus Hover",value:"focus hover"},{label:"Active",value:"active"},{label:"Active Hover",value:"active hover"}],disabled:[{label:"",value:!1},{label:"Disabled",value:!0}]},o=>!(o.disabled&&!["","hover"].includes(o.className))),children:({disabled:o,...l})=>e.jsx(b,{variant:"inverse",children:e.jsxs(r,{children:[e.jsxs(r.Label,{disabled:o,variant:"inverse",children:[e.jsx(r.Label.Input,{...l}),e.jsx(r.Label.Text,{children:"Email"})]}),e.jsxs(r.Label,{disabled:o,variant:"inverse",children:[e.jsx(r.Label.Input,{...l}),e.jsx(r.Label.Text,{children:"Phone"})]})]})})})})})},c={parameters:{canvasProviderDecorator:{theme:R}},render:s.render},u={parameters:{canvasProviderDecorator:{theme:R}},render:i.render};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <RadioStatesTest />
}`,...s.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <RadioStatesTest darkMode />
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div>
      <StaticStates>
        <ComponentStatesTable rowProps={permutateProps({
        checked: [{
          value: true,
          label: 'Checked'
        }, {
          value: false,
          label: 'Unchecked'
        }]
      })} columnProps={permutateProps({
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
        if (props.disabled && !['', 'hover'].includes(props.className)) {
          return false;
        }
        return true;
      })}>
          {({
          disabled,
          ...props
        }) => <TestCellContainer variant="inverse">
              <RadioGroup>
                <RadioGroup.Label disabled={disabled} variant="inverse">
                  <RadioGroup.Label.Input {...props} />
                  <RadioGroup.Label.Text>Email</RadioGroup.Label.Text>
                </RadioGroup.Label>
                <RadioGroup.Label disabled={disabled} variant="inverse">
                  <RadioGroup.Label.Input {...props} />
                  <RadioGroup.Label.Text>Phone</RadioGroup.Label.Text>
                </RadioGroup.Label>
              </RadioGroup>
            </TestCellContainer>}
        </ComponentStatesTable>
      </StaticStates>
    </div>
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    canvasProviderDecorator: {
      theme: customColorTheme
    }
  },
  render: RadioStates.render
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: {
    canvasProviderDecorator: {
      theme: customColorTheme
    }
  },
  render: InverseRadioStates.render
}`,...u.parameters?.docs?.source}}};const Z=["RadioStates","RadioStatesInDarkMode","InverseRadioStates","RadioThemedStates","RadioInverseThemedStates"];export{i as InverseRadioStates,u as RadioInverseThemedStates,s as RadioStates,d as RadioStatesInDarkMode,c as RadioThemedStates,Z as __namedExportsOrder,Y as default};
