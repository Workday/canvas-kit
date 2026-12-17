import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{T as o}from"./TestCellContainer-XV7M9WNb.js";import{S as t}from"./StaticStates-BWkD3mMq.js";import{C as c}from"./ComponentStatesTable-BpSk-Myc.js";import{p as a}from"./permutateProps-CtMwpv-x.js";import{c as A}from"./check-QC8iFsXl.js";import{A as v,a as C,b,c as h,d as k}from"./AccessoryMedia-bqOmZ9Y9.js";import"./CanvasProvider-i7ssEfjV.js";import"./index-BOUtKXIx.js";import"./palette-Cq_qhp9M.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./SystemIcon-CeSkm7XN.js";import"./Svg-C4oDspiZ.js";import"./px2rem-C0KbprIx.js";import"./components-DVWFiYX9.js";import"./txt-BmhMkUi-.js";import"./document-85MnXE68.js";import"./stack-PG0NjlJh.js";import"./cornerShape-CzQELUvv.js";const X={title:"Testing/Labs/Accessory",parameters:{chromatic:{disable:!1}}},l=["extraSmall","small","medium","large","extraLarge"],M=["grey","green","blue","purple","amber","magenta","red","orange","outline"],j=["pdf","spreadsheet","document","presentation","video","file","txt"],y=[{label:"Light Mode",value:!1},{label:"Dark Mode",value:!0}],g="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 160 80">
      <rect width="160" height="80" fill="#1c2833"/>
      <circle cx="40" cy="40" r="22" fill="#243140"/>
      <circle cx="80" cy="28" r="18" fill="#0e1620"/>
      <circle cx="118" cy="48" r="24" fill="#2c3a48"/>
    </svg>`),z=({darkMode:r})=>e.jsx(t,{children:e.jsx(c,{rowProps:a({variant:M.map(s=>({value:s,label:s}))}),columnProps:a({size:l.map(s=>({value:s,label:s}))}),children:s=>e.jsx(o,{darkMode:r,centerize:!0,children:e.jsx(h,{icon:A,size:s.size,variant:s.variant})})})}),i=()=>e.jsx(z,{}),n=()=>e.jsx(z,{darkMode:!0}),p=()=>e.jsx(t,{children:e.jsx(c,{rowProps:a({size:l.map(r=>({value:r,label:r}))}),columnProps:a({darkMode:y,className:[{label:"Default",value:""}]}),children:({darkMode:r,...s})=>e.jsx(o,{darkMode:r,centerize:!0,children:e.jsx(v,{size:s.size,src:g})})})}),m=()=>e.jsx(t,{children:e.jsx(c,{rowProps:a({size:l.map(r=>({value:r,label:r}))}),columnProps:a({darkMode:y,className:[{label:"Workday",value:""}]}),children:({darkMode:r,...s})=>e.jsx(o,{darkMode:r,centerize:!0,children:e.jsx(C,{size:s.size,url:"workday.com"})})})}),x=({darkMode:r})=>e.jsx(t,{children:e.jsx(c,{rowProps:a({type:j.map(s=>({value:s,label:s}))}),columnProps:a({size:l.map(s=>({value:s,label:s}))}),children:s=>e.jsx(o,{darkMode:r,centerize:!0,children:e.jsx(k,{size:s.size,type:s.type})})})}),d=()=>e.jsx(x,{}),u=()=>e.jsx(x,{darkMode:!0}),S=()=>e.jsx(t,{children:e.jsx(c,{rowProps:a({size:l.map(r=>({value:r,label:r}))}),columnProps:a({darkMode:y,className:[{label:"Apr 30",value:""}]}),children:({darkMode:r,...s})=>e.jsx(o,{darkMode:r,centerize:!0,children:e.jsx(b,{date:30,month:"Apr",size:s.size})})})});i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"() => <AccessoryIconTest />",...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"() => <AccessoryIconTest darkMode />",...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => <StaticStates>
    <ComponentStatesTable rowProps={permutateProps({
    size: sizes.map(size => ({
      value: size,
      label: size
    }))
  })} columnProps={permutateProps({
    darkMode: modeColumn,
    className: [{
      label: 'Default',
      value: ''
    }]
  })}>
      {({
      darkMode,
      ...props
    }) => <TestCellContainer darkMode={darkMode} centerize>
          <AccessoryMedia size={props.size} src={photo} />
        </TestCellContainer>}
    </ComponentStatesTable>
  </StaticStates>`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => <StaticStates>
    <ComponentStatesTable rowProps={permutateProps({
    size: sizes.map(size => ({
      value: size,
      label: size
    }))
  })} columnProps={permutateProps({
    darkMode: modeColumn,
    className: [{
      label: 'Workday',
      value: ''
    }]
  })}>
      {({
      darkMode,
      ...props
    }) => <TestCellContainer darkMode={darkMode} centerize>
          <AccessoryFavicon size={props.size} url="workday.com" />
        </TestCellContainer>}
    </ComponentStatesTable>
  </StaticStates>`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"() => <AccessoryFileTest />",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"() => <AccessoryFileTest darkMode />",...u.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`() => <StaticStates>
    <ComponentStatesTable rowProps={permutateProps({
    size: sizes.map(size => ({
      value: size,
      label: size
    }))
  })} columnProps={permutateProps({
    darkMode: modeColumn,
    className: [{
      label: 'Apr 30',
      value: ''
    }]
  })}>
      {({
      darkMode,
      ...props
    }) => <TestCellContainer darkMode={darkMode} centerize>
          <AccessoryCalendar date={30} month="Apr" size={props.size} />
        </TestCellContainer>}
    </ComponentStatesTable>
  </StaticStates>`,...S.parameters?.docs?.source}}};const Y=["AccessoryIconStates","AccessoryIconStatesInDarkMode","AccessoryMediaStates","AccessoryFaviconStates","AccessoryFileStates","AccessoryFileStatesInDarkMode","AccessoryCalendarStates"];export{S as AccessoryCalendarStates,m as AccessoryFaviconStates,d as AccessoryFileStates,u as AccessoryFileStatesInDarkMode,i as AccessoryIconStates,n as AccessoryIconStatesInDarkMode,p as AccessoryMediaStates,Y as __namedExportsOrder,X as default};
