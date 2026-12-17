import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{c as E,t as G}from"./customThemes-DVWszF8o.js";import{T as v}from"./TestCellContainer-XV7M9WNb.js";import{I as r}from"./InputGroup-DYBx1Mic.js";import{s as m}from"./search-Covv3I7p.js";import{x as I}from"./x-small-DpdwkvCb.js";import{T as l}from"./TextInput-He-IDpyR.js";import{S as T}from"./StaticStates-BWkD3mMq.js";import{C as S}from"./ComponentStatesTable-BpSk-Myc.js";import{C as f}from"./CanvasProvider-i7ssEfjV.js";import{p as c}from"./px2rem-C0KbprIx.js";import{S as x}from"./SystemIcon-CeSkm7XN.js";import{T as h}from"./TertiaryButton-B0Upbchh.js";import{c as i}from"./index-BOUtKXIx.js";import{p as b}from"./permutateProps-CtMwpv-x.js";import"./palette-Cq_qhp9M.js";import"./cs-Dd8HC6uL.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./components-DVWFiYX9.js";import"./models-CHTjB2ql.js";import"./size-DcaoVaup.js";import"./mergeStyles-5gv1PMUZ.js";import"./Box-B_4akQ8l.js";import"./index-J-LHz1mZ.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./useConstant-B_SD0x5s.js";import"./flex-CpiPB0UP.js";import"./grid-BuW9frld.js";import"./types-DXdjelYI.js";import"./cornerShape-CzQELUvv.js";import"./Svg-C4oDspiZ.js";import"./BaseButton-Dfy8SrRU.js";import"./Button-DMyY4YCV.js";const se={title:"Testing/Inputs/Text Input",component:l,parameters:{chromatic:{disable:!1}}},j=({darkMode:t,theme:u})=>e.jsx(T,{theme:G(u),children:e.jsx(S,{rowProps:b({value:[{value:"Input value",label:"With Value"},{value:"",label:"No Value"}],placeholder:[{value:"Placeholder",label:"Placeholder"}],error:[{value:void 0,label:""},{value:l.ErrorType.Caution,label:"Caution"},{value:l.ErrorType.Error,label:"Error"}]},n=>!(n.value===""&&!n.placeholder)),columnProps:b({className:[{label:"Default",value:""},{label:"Hover",value:"hover"},{label:"Focus",value:"focus"},{label:"Focus Hover",value:"focus hover"},{label:"Active",value:"active"},{label:"Active Hover",value:"active hover"}],disabled:[{label:"",value:!1},{label:"Disabled",value:!0}]},n=>!(n.disabled&&!["","hover"].includes(n.className))),children:n=>e.jsx(v,{darkMode:t,children:e.jsx(l,{...n,cs:{minWidth:c(60),width:c(100)},onChange:()=>{}})})})}),a=({theme:t}={})=>e.jsx(j,{theme:t}),o=()=>e.jsx(a,{theme:E}),s=()=>e.jsx(j,{darkMode:!0}),p=()=>e.jsx(T,{children:e.jsx(S,{rowProps:[{label:"Start",props:{start:[e.jsx(r.InnerStart,{children:e.jsx(x,{icon:m,size:"sm"})})]}},{label:"End",props:{end:[e.jsx(r.InnerEnd,{children:e.jsx(h,{role:"presentation",icon:I,size:"small",tabIndex:-1})})]}},{label:"Both",props:{start:[e.jsx(r.InnerStart,{children:e.jsx(x,{icon:m,size:"sm"})})],end:[e.jsx(r.InnerEnd,{children:e.jsx(h,{role:"presentation",icon:I,size:"small",tabIndex:-1})})]}},{label:"Multiple",props:{start:[e.jsx(r.InnerStart,{children:e.jsx("span",{children:"1"})}),e.jsx(r.InnerStart,{children:e.jsx("span",{children:"2"})}),e.jsx(r.InnerStart,{children:e.jsx("span",{children:"3"})})],end:[e.jsx(r.InnerEnd,{children:e.jsx("span",{children:"4"})}),e.jsx(r.InnerEnd,{children:e.jsx("span",{children:"5"})}),e.jsx(r.InnerEnd,{children:e.jsx("span",{children:"6"})})]}},{label:"ClearButton w/ value",props:{placeholder:"Placeholder",value:"Some Value",start:[],end:[e.jsx(r.InnerEnd,{children:e.jsx(r.ClearButton,{})})]}},{label:"ClearButton w/o value",props:{placeholder:"",value:"",start:[],end:[e.jsx(r.InnerEnd,{children:e.jsx(r.ClearButton,{})})]}},{label:"Variable Width",props:{end:[e.jsx(r.InnerEnd,{width:"10px",cs:{background:i.surface.info.strong},children:e.jsx("span",{children:"1"})}),e.jsx(r.InnerEnd,{width:"20px",cs:{background:i.surface.warning.strong},children:e.jsx("span",{children:"2"})}),e.jsx(r.InnerEnd,{width:"30px",cs:{background:i.surface.success.strong},children:e.jsx("span",{children:"3"})})]}}],columnProps:[{label:"LTR",props:{dir:"ltr"}},{label:"RTL",props:{dir:"rtl"}},{label:"LTR Dark Mode",props:{dir:"ltr",darkMode:!0}},{label:"RTL Dark Mode",props:{dir:"rtl",darkMode:!0}}],children:({value:t,placeholder:u,darkMode:n,...d})=>e.jsx(f,{dir:d.dir,children:e.jsx(v,{darkMode:n,children:e.jsxs(r,{cs:{width:c(300),justifyContent:"end"},children:[d.start,e.jsx(r.Input,{placeholder:u,value:t??"Very Long Text. Very Long Text. Very Long Text."}),d.end]})})})})});a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`({
  theme
} = {}) => <TextInputTest theme={theme} />`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"() => <TextInputStates theme={customColorTheme} />",...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"() => <TextInputTest darkMode />",...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => <StaticStates>
    <ComponentStatesTable rowProps={[{
    label: 'Start',
    props: {
      start: [<InputGroup.InnerStart>
                <SystemIcon icon={searchIcon} size="sm" />
              </InputGroup.InnerStart>]
    }
  }, {
    label: 'End',
    props: {
      end: [<InputGroup.InnerEnd>
                <TertiaryButton role="presentation" icon={xSmallIcon} size="small" tabIndex={-1} />
              </InputGroup.InnerEnd>]
    }
  }, {
    label: 'Both',
    props: {
      start: [<InputGroup.InnerStart>
                <SystemIcon icon={searchIcon} size="sm" />
              </InputGroup.InnerStart>],
      end: [<InputGroup.InnerEnd>
                <TertiaryButton role="presentation" icon={xSmallIcon} size="small" tabIndex={-1} />
              </InputGroup.InnerEnd>]
    }
  }, {
    label: 'Multiple',
    props: {
      start: [<InputGroup.InnerStart>
                <span>1</span>
              </InputGroup.InnerStart>, <InputGroup.InnerStart>
                <span>2</span>
              </InputGroup.InnerStart>, <InputGroup.InnerStart>
                <span>3</span>
              </InputGroup.InnerStart>],
      end: [<InputGroup.InnerEnd>
                <span>4</span>
              </InputGroup.InnerEnd>, <InputGroup.InnerEnd>
                <span>5</span>
              </InputGroup.InnerEnd>, <InputGroup.InnerEnd>
                <span>6</span>
              </InputGroup.InnerEnd>]
    }
  }, {
    label: 'ClearButton w/ value',
    props: {
      placeholder: 'Placeholder',
      value: 'Some Value',
      start: [],
      end: [<InputGroup.InnerEnd>
                <InputGroup.ClearButton />
              </InputGroup.InnerEnd>]
    }
  }, {
    label: 'ClearButton w/o value',
    props: {
      placeholder: '',
      value: '',
      start: [],
      end: [<InputGroup.InnerEnd>
                <InputGroup.ClearButton />
              </InputGroup.InnerEnd>]
    }
  }, {
    label: 'Variable Width',
    props: {
      end: [<InputGroup.InnerEnd width="10px" cs={{
        background: system.color.surface.info.strong
      }}>
                <span>1</span>
              </InputGroup.InnerEnd>, <InputGroup.InnerEnd width="20px" cs={{
        background: system.color.surface.warning.strong
      }}>
                <span>2</span>
              </InputGroup.InnerEnd>, <InputGroup.InnerEnd width="30px" cs={{
        background: system.color.surface.success.strong
      }}>
                <span>3</span>
              </InputGroup.InnerEnd>]
    }
  }]} columnProps={[{
    label: 'LTR',
    props: {
      dir: 'ltr'
    }
  }, {
    label: 'RTL',
    props: {
      dir: 'rtl'
    }
  }, {
    label: 'LTR Dark Mode',
    props: {
      dir: 'ltr',
      darkMode: true
    }
  }, {
    label: 'RTL Dark Mode',
    props: {
      dir: 'rtl',
      darkMode: true
    }
  }]}>
      {({
      value,
      placeholder,
      darkMode,
      ...props
    }) => <CanvasProvider dir={props.dir}>
          <TestCellContainer darkMode={darkMode}>
            <InputGroup cs={{
          width: px2rem(300),
          justifyContent: 'end'
        }}>
              {props.start}
              <InputGroup.Input placeholder={placeholder} value={value ?? 'Very Long Text. Very Long Text. Very Long Text.'} />
              {props.end}
            </InputGroup>
          </TestCellContainer>
        </CanvasProvider>}
    </ComponentStatesTable>
  </StaticStates>`,...p.parameters?.docs?.source}}};const pe=["TextInputStates","TextInputThemedStates","TextInputStatesInDarkMode","InputGroupStates"];export{p as InputGroupStates,a as TextInputStates,s as TextInputStatesInDarkMode,o as TextInputThemedStates,pe as __namedExportsOrder,se as default};
