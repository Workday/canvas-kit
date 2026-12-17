import{j as n}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{T as o}from"./TestCellContainer-XV7M9WNb.js";import{C as a}from"./CountBadge-BLQIat-a.js";import{C as t}from"./ComponentStatesTable-BpSk-Myc.js";import"./CanvasProvider-i7ssEfjV.js";import"./index-BOUtKXIx.js";import"./palette-Cq_qhp9M.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./components-DVWFiYX9.js";const M={title:"Testing/Indicators/Badge/CountBadge",component:a,parameters:{ReadmePath:"react/badge",chromatic:{disable:!1}}},e={render:()=>n.jsx(t,{columnProps:[{label:"Single Digit",props:{count:1}},{label:"Double Digit",props:{count:23}},{label:"Triple Digit",props:{count:456}},{label:"Greater than 999",props:{count:1e3}},{label:"Custom Limit",props:{count:100,limit:100}}],rowProps:[{label:"Default High Emphasis",props:{}},{label:"Default Low Emphasis",props:{emphasis:"low"}},{label:"Dark Mode High Emphasis",props:{darkMode:!0,emphasis:"high"}},{label:"Dark Mode Low Emphasis",props:{darkMode:!0,emphasis:"low"}},{label:"Inverse High Emphasis",props:{variant:"inverse"}},{label:"Inverse Low Emphasis",props:{emphasis:"low",variant:"inverse"}},{label:"Dark Mode Inverse High Emphasis",props:{darkMode:!0,variant:"inverse"}},{label:"Dark Mode Inverse Low Emphasis",props:{darkMode:!0,emphasis:"low",variant:"inverse"}}],children:({darkMode:s,...r})=>n.jsx(o,{darkMode:s,variant:r.variant,centerize:!0,children:n.jsx(a,{...r})})})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <ComponentStatesTable columnProps={[{
      label: 'Single Digit',
      props: {
        count: 1
      }
    }, {
      label: 'Double Digit',
      props: {
        count: 23
      }
    }, {
      label: 'Triple Digit',
      props: {
        count: 456
      }
    }, {
      label: 'Greater than 999',
      props: {
        count: 1000
      }
    }, {
      label: 'Custom Limit',
      props: {
        count: 100,
        limit: 100
      }
    }]} rowProps={[{
      label: 'Default High Emphasis',
      props: {}
    }, {
      label: 'Default Low Emphasis',
      props: {
        emphasis: 'low'
      }
    }, {
      label: 'Dark Mode High Emphasis',
      props: {
        darkMode: true,
        emphasis: 'high'
      }
    }, {
      label: 'Dark Mode Low Emphasis',
      props: {
        darkMode: true,
        emphasis: 'low'
      }
    }, {
      label: 'Inverse High Emphasis',
      props: {
        variant: 'inverse'
      }
    }, {
      label: 'Inverse Low Emphasis',
      props: {
        emphasis: 'low',
        variant: 'inverse'
      }
    }, {
      label: 'Dark Mode Inverse High Emphasis',
      props: {
        darkMode: true,
        variant: 'inverse'
      }
    }, {
      label: 'Dark Mode Inverse Low Emphasis',
      props: {
        darkMode: true,
        emphasis: 'low',
        variant: 'inverse'
      }
    }]}>
        {({
        darkMode,
        ...props
      }) => <TestCellContainer darkMode={darkMode} variant={props.variant} centerize>
            <CountBadge {...props} />
          </TestCellContainer>}
      </ComponentStatesTable>;
  }
}`,...e.parameters?.docs?.source}}};const w=["CountBadgeStates"];export{e as CountBadgeStates,w as __namedExportsOrder,M as default};
