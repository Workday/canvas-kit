import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{r as p}from"./index-IfJi-UCQ.js";import{T as C}from"./TestCellContainer-DxrgKEnH.js";import{C as a,d as l}from"./ColorPicker-Cstq9z3E.js";import{S as d}from"./StaticStates-C_k2AB2a.js";import{C as x}from"./ComponentStatesTable-BJxE4d7i.js";import"./CanvasProvider-c2BPZ9qm.js";import"./index-BOUtKXIx.js";import"./palette-C5_1-fXM.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./ColorInput-dcKC727D.js";import"./check-small-b-mK6DdX.js";import"./SystemIcon-BMoVjns7.js";import"./Svg-Cy_YpL17.js";import"./px2rem-C0KbprIx.js";import"./components-RKAKTu-n.js";import"./index-J-LHz1mZ.js";import"./cornerShape-EDRPZOzF.js";import"./TextInput-C4MA9TIv.js";import"./types-DXdjelYI.js";import"./mergeStyles-BnWWTFNq.js";import"./Box-BCoC-v30.js";import"./useConstant-B_SD0x5s.js";import"./flex-DqxAu2BL.js";import"./grid-BOUhpstp.js";import"./TypeLevelComponents-p2R3NjUG.js";import"./Text-CMBdxoI4.js";import"./FormField-BQ4Z2W2J.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./check-Cl2_T5pt.js";import"./SecondaryButton-CX0OggPO.js";import"./BaseButton-Dd1qvSQB.js";import"./Button-CYVjs8LF.js";const i=()=>{const t=p.useRef(null),[n,m]=p.useState(""),c=u=>{m(u),t.current?.focus()};return e.jsxs("div",{className:"App",children:[e.jsx(a,{showCustomHexInput:!0,onColorChange:c}),e.jsx("label",{htmlFor:"test",children:"Text Area"}),e.jsx("textarea",{id:"test",style:{color:n},ref:t})]})};i.__RAW__=`import * as React from 'react';

import {ColorPicker} from '@workday/canvas-kit-preview-react/color-picker';

export const InputInteraction = () => {
  const textAreaRef = React.useRef(null);
  const [color, setColor] = React.useState('');
  const handleColorChange = (c: string) => {
    setColor(c);
    textAreaRef.current?.focus();
  };
  return (
    <div className="App">
      <ColorPicker showCustomHexInput onColorChange={handleColorChange} />
      <label htmlFor="test">Text Area</label>
      <textarea id="test" style={{color: color}} ref={textAreaRef} />
    </div>
  );
};
`;const Z={title:"Testing/Preview/Color Picker",component:a},o={render:i},s=()=>{},r={parameters:{chromatic:{disable:!1,pauseAnimationAtEnd:!0}},render:()=>e.jsx(d,{children:e.jsx(x,{rowProps:[{label:"Default",props:{}},{label:"with Hex Input",props:{showCustomHexInput:!0}},{label:"With Reset",props:{resetColor:l.blueberry400,resetLabel:"Reset",onColorReset:s}},{label:"With Reset and Hex Input",props:{showCustomHexInput:!0,resetColor:l.blueberry400,resetLabel:"Reset",onColorReset:s}}],columnProps:[{label:"Default",props:{}},{label:"Dark Mode",props:{darkMode:!0}}],children:({darkMode:t,...n})=>e.jsx(C,{darkMode:t,children:e.jsx(a,{...n,onColorChange:s})})})})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: InputInteractionExample
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disable: false,
      pauseAnimationAtEnd: true
    }
  },
  render: () => <StaticStates>
      <ComponentStatesTable rowProps={[{
      label: 'Default',
      props: {}
    }, {
      label: 'with Hex Input',
      props: {
        showCustomHexInput: true
      }
    }, {
      label: 'With Reset',
      props: {
        resetColor: defaultColorSet.blueberry400,
        resetLabel: 'Reset',
        onColorReset: noop
      }
    }, {
      label: 'With Reset and Hex Input',
      props: {
        showCustomHexInput: true,
        resetColor: defaultColorSet.blueberry400,
        resetLabel: 'Reset',
        onColorReset: noop
      }
    }]} columnProps={[{
      label: 'Default',
      props: {}
    }, {
      label: 'Dark Mode',
      props: {
        darkMode: true
      }
    }]}>
        {({
        darkMode,
        ...props
      }) => <TestCellContainer darkMode={darkMode}>
            <ColorPicker {...props} onColorChange={noop} />
          </TestCellContainer>}
      </ComponentStatesTable>
    </StaticStates>
}`,...r.parameters?.docs?.source}}};const ee=["InputInteraction","ColorPickerStates"];export{r as ColorPickerStates,o as InputInteraction,ee as __namedExportsOrder,Z as default};
