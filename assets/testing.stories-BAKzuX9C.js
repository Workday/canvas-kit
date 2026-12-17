import{j as n}from"./jsx-runtime-Bu6AqWCO.js";import"./index-IfJi-UCQ.js";import{T as s}from"./TestCellContainer-XV7M9WNb.js";import{C as a}from"./Card-AJl-J00L.js";import{S as i}from"./StaticStates-BWkD3mMq.js";import{C as d}from"./ComponentStatesTable-BpSk-Myc.js";import{p as l}from"./padding-5dj7qfRs.js";import{d as m}from"./depth-oIeCmrEF.js";import{p as r}from"./px2rem-C0KbprIx.js";import"./CanvasProvider-i7ssEfjV.js";import"./index-BOUtKXIx.js";import"./palette-Cq_qhp9M.js";import"./cs-Dd8HC6uL.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./shape-VKa7qdny.js";import"./components-DVWFiYX9.js";import"./mergeStyles-5gv1PMUZ.js";import"./Box-B_4akQ8l.js";import"./index-J-LHz1mZ.js";import"./useConstant-B_SD0x5s.js";import"./flex-CpiPB0UP.js";import"./grid-BuW9frld.js";import"./Text-BexWHLUP.js";import"./cornerShape-CzQELUvv.js";const I={title:"Testing/Containers/Card",component:a,parameters:{chromatic:{disable:!1}}},t={render:()=>n.jsx(i,{children:n.jsx(d,{rowProps:[{label:"Without Heading",props:{heading:!1}},{label:"Default",props:{variant:""}},{label:"Alt",props:{variant:"alt"}},{label:"Tonal",props:{variant:"tonal"}},{label:"With Heading",props:{}},{label:"With custom padding (0px)",props:{cs:{padding:"0"}}},{label:"With custom padding (16px)",props:{cs:{padding:l.md}}},{label:"With custom gap (0px)",props:{cs:{gap:"0"}}},{label:"With custom box shadow (system.depth[1])",props:{cs:{boxShadow:m[1]}}},{label:"With custom width (300px)",props:{cs:{width:r(300)}}},{label:"With custom height (400px)",props:{cs:{height:r(400)}}}],columnProps:[{label:"Light Mode",props:{}},{label:"Dark Mode",props:{darkMode:!0}}],children:({heading:o=!0,darkMode:p,...e})=>n.jsx(s,{darkMode:p,variant:e.variant,children:n.jsxs(a,{...e,children:[o&&n.jsx(a.Heading,{children:"Delete Item"}),n.jsx(a.Body,{children:"Card Content"})]})})})})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <StaticStates>
      <ComponentStatesTable rowProps={[{
      label: 'Without Heading',
      props: {
        heading: false
      }
    }, {
      label: 'Default',
      props: {
        variant: ''
      }
    }, {
      label: 'Alt',
      props: {
        variant: 'alt'
      }
    }, {
      label: 'Tonal',
      props: {
        variant: 'tonal'
      }
    }, {
      label: 'With Heading',
      props: {}
    }, {
      label: 'With custom padding (0px)',
      props: {
        cs: {
          padding: '0'
        }
      }
    }, {
      label: 'With custom padding (16px)',
      props: {
        cs: {
          padding: system.padding.md
        }
      }
    }, {
      label: 'With custom gap (0px)',
      props: {
        cs: {
          gap: '0'
        }
      }
    }, {
      label: 'With custom box shadow (system.depth[1])',
      props: {
        cs: {
          boxShadow: system.depth[1]
        }
      }
    }, {
      label: 'With custom width (300px)',
      props: {
        cs: {
          width: px2rem(300)
        }
      }
    }, {
      label: 'With custom height (400px)',
      props: {
        cs: {
          height: px2rem(400)
        }
      }
    }]} columnProps={[{
      label: 'Light Mode',
      props: {}
    }, {
      label: 'Dark Mode',
      props: {
        darkMode: true
      }
    }]}>
        {({
        heading = true,
        darkMode,
        ...props
      }) => <TestCellContainer darkMode={darkMode} variant={props.variant}>
            <Card {...props}>
              {heading && <Card.Heading>Delete Item</Card.Heading>}
              <Card.Body>Card Content</Card.Body>
            </Card>
          </TestCellContainer>}
      </ComponentStatesTable>
    </StaticStates>
}`,...t.parameters?.docs?.source}}};const L=["CardStates"];export{t as CardStates,L as __namedExportsOrder,I as default};
