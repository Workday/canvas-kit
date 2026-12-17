import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{e as x}from"./index-IfJi-UCQ.js";import{T as c}from"./TestCellContainer-XV7M9WNb.js";import{B as r}from"./Breadcrumbs-Csu_2eWG.js";import{S as u}from"./StaticStates-BWkD3mMq.js";import{C as p}from"./ComponentStatesTable-BpSk-Myc.js";import{c as B}from"./cs-Dd8HC6uL.js";import{p as o}from"./px2rem-C0KbprIx.js";import{C as k}from"./CanvasProvider-i7ssEfjV.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./index-BOUtKXIx.js";import"./useOverflowListItemMeasure-VFJkMXB8.js";import"./useListItemRegister-wYhRpv_B.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./useMount-CAK2BN3_.js";import"./components-DVWFiYX9.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-USVM6ioV.js";import"./getTransformFromPlacement-CzfDbuzk.js";import"./useDisclosureModel-ySjWLcPL.js";import"./useTooltip-zhalwtHX.js";import"./mergeStyles-5gv1PMUZ.js";import"./Box-B_4akQ8l.js";import"./index-J-LHz1mZ.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./flex-CpiPB0UP.js";import"./grid-BuW9frld.js";import"./gap-BWoDSg_j.js";import"./useCloseOnEscape-D25Ictg_.js";import"./Popper-BzLEch7y.js";import"./isElementRTL-lizwOp5U.js";import"./Card-AJl-J00L.js";import"./Text-BexWHLUP.js";import"./cornerShape-CzQELUvv.js";import"./OverflowTooltip-Dz1SQqm3.js";import"./useListItemRovingFocus-_TtBRh9w.js";import"./useListItemSelect-BnE9OdlE.js";import"./SystemIcon-CeSkm7XN.js";import"./Svg-C4oDspiZ.js";import"./useReturnFocus-BZ3R4l7G.js";import"./useFocusRedirect-8qwPTg7c.js";import"./check-QC8iFsXl.js";import"./usePopupTarget-DiJRwjX0.js";import"./SecondaryButton-BIk1HXBl.js";import"./BaseButton-Dfy8SrRU.js";import"./Button-DMyY4YCV.js";import"./chevron-right-small-DVXOOI1w.js";import"./Hyperlink-xD9jYSx0.js";import"./related-actions-DbnefmNn.js";import"./useOverflowListTarget-A3daWTi3.js";import"./TertiaryButton-B0Upbchh.js";import"./palette-Cq_qhp9M.js";const fe={title:"Testing/Navigation/Breadcrumbs",component:r,parameters:{chromatic:{disable:!1}}},h=B({base:{},modifiers:{isTruncated:{true:{maxWidth:o(100)}}}}),d={render:()=>e.jsx(u,{children:e.jsx(p,{rowProps:[{label:"Without truncation",props:{}},{label:"With Truncated items",props:{isTruncated:!0}}],columnProps:[{label:"Light Mode",props:{}},{label:"Dark Mode",props:{darkMode:!0}}],children:({darkMode:t,...i})=>e.jsx(c,{darkMode:t,children:e.jsx(r,{"aria-label":"Breadcrumbs",children:e.jsxs(r.List,{children:[e.jsx(r.Item,{children:e.jsx(r.Link,{href:"#",children:"Home"})}),e.jsx(r.Item,{children:e.jsx(r.Link,{href:"#",cs:h({isTruncated:i.isTruncated}),children:"Breakfast Menus"})}),e.jsx(r.CurrentItem,{cs:h({isTruncated:i.isTruncated}),children:"House Specialty Pies"})]})})})})})},M=B({vars:{maxWidth:""},base:({maxWidth:t})=>({maxWidth:t})}),m={render:()=>{const[t]=x.useState([{id:"1",text:"Home",link:"/"},{id:"2",text:"Second Link",link:"#"},{id:"3",text:"Third Link",link:"#"},{id:"4",text:"Fourth Link",link:"#"},{id:"5",text:"Fifth Link",link:"#"},{id:"6",text:"Sixth Link",link:"#"},{id:"7",text:"Current"}]);return e.jsx(u,{children:e.jsx(p,{rowProps:[{label:"Lowest level",props:{maxWidth:150}},{label:"2 items displayed",props:{maxWidth:250}},{label:"3 items displayed",props:{maxWidth:350}}],columnProps:[{label:"Light Mode",props:{}},{label:"Dark Mode",props:{darkMode:!0}}],children:({darkMode:i,...b})=>e.jsx(c,{darkMode:i,children:e.jsxs(r,{items:t,"aria-label":"Breadcrumbs",children:[e.jsx(r.List,{cs:M({maxWidth:o(b.maxWidth)}),overflowButton:e.jsx(r.OverflowButton,{"aria-label":"More links"}),children:s=>s.link?e.jsx(r.Item,{children:e.jsx(r.Link,{href:s.link,children:s.text})}):e.jsx(r.CurrentItem,{children:s.text})}),e.jsx(r.Menu.Popper,{children:e.jsx(r.Menu.Card,{cs:{maxWidth:o(300),maxHeight:o(200)},children:e.jsx(r.Menu.List,{children:s=>e.jsx(r.Menu.Item,{children:s.text})})})})]})})})})}},n={render:()=>{const[t]=x.useState([{id:"1",text:"Home",link:"/"},{id:"2",text:"Current"}]),[i]=x.useState([{id:"1",text:"Home",link:"/"},{id:"2",text:"Second Link",link:"#"},{id:"3",text:"Current"}]);return e.jsx(u,{children:e.jsx(p,{rowProps:[{label:"Overflow with only 2 items total",props:{maxWidth:150,items:t}},{label:"Overflow with only 3 items total",props:{maxWidth:250,items:i}}],columnProps:[{label:"Light Mode",props:{}},{label:"Dark Mode",props:{darkMode:!0}}],children:({darkMode:b,...s})=>e.jsx(c,{darkMode:b,children:e.jsxs(r,{items:s.items,"aria-label":"Breadcrumbs",children:[e.jsx(r.List,{maxWidth:s.maxWidth,overflowButton:e.jsx(r.OverflowButton,{"aria-label":"More links"}),children:a=>a.link?e.jsx(r.Item,{children:e.jsx(r.Link,{href:a.link,children:a.text})}):e.jsx(r.CurrentItem,{children:a.text})}),e.jsx(r.Menu.Popper,{children:e.jsx(r.Menu.Card,{cs:{maxWidth:o(300),maxHeight:o(200)},children:e.jsx(r.Menu.List,{children:a=>e.jsx(r.Menu.Item,{children:a.text})})})})]})})})})}},l={render:()=>e.jsx(u,{children:e.jsx(p,{rowProps:[{label:"Without truncation",props:{}},{label:"With Truncated items",props:{isTruncated:!0}}],columnProps:[{label:"Light Mode",props:{}},{label:"Dark Mode",props:{darkMode:!0}}],children:({darkMode:t,...i})=>e.jsx(c,{darkMode:t,children:e.jsx(k,{dir:"rtl",children:e.jsx(r,{"aria-label":"Breadcrumbs",children:e.jsxs(r.List,{children:[e.jsx(r.Item,{children:e.jsx(r.Link,{href:"#",children:"תנ״ך"})}),e.jsx(r.Item,{children:e.jsx(r.Link,{href:"#",maxWidth:i.isTruncated?100:void 0,children:"משלי"})}),e.jsx(r.CurrentItem,{maxWidth:i.isTruncated?100:void 0,children:"בני תורתי אל־תשכח ומצותי יצר לבך׃"})]})})})})})})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <StaticStates>
        <ComponentStatesTable rowProps={[{
        label: 'Without truncation',
        props: {}
      }, {
        label: 'With Truncated items',
        props: {
          isTruncated: true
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
          darkMode,
          ...props
        }) => {
          return <TestCellContainer darkMode={darkMode}>
                <Breadcrumbs aria-label="Breadcrumbs">
                  <Breadcrumbs.List>
                    <Breadcrumbs.Item>
                      <Breadcrumbs.Link href="#">Home</Breadcrumbs.Link>
                    </Breadcrumbs.Item>
                    <Breadcrumbs.Item>
                      <Breadcrumbs.Link href="#" cs={breadcrumbsItemStencil({
                    isTruncated: props.isTruncated
                  })}>
                        Breakfast Menus
                      </Breadcrumbs.Link>
                    </Breadcrumbs.Item>
                    <Breadcrumbs.CurrentItem cs={breadcrumbsItemStencil({
                  isTruncated: props.isTruncated
                })}>
                      House Specialty Pies
                    </Breadcrumbs.CurrentItem>
                  </Breadcrumbs.List>
                </Breadcrumbs>
              </TestCellContainer>;
        }}
        </ComponentStatesTable>
      </StaticStates>;
  }
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => {
    interface Breadcrumb {
      id: string;
      link?: string;
      text: string;
    }
    const [items] = React.useState<Breadcrumb[]>([{
      id: '1',
      text: 'Home',
      link: '/'
    }, {
      id: '2',
      text: 'Second Link',
      link: '#'
    }, {
      id: '3',
      text: 'Third Link',
      link: '#'
    }, {
      id: '4',
      text: 'Fourth Link',
      link: '#'
    }, {
      id: '5',
      text: 'Fifth Link',
      link: '#'
    }, {
      id: '6',
      text: 'Sixth Link',
      link: '#'
    }, {
      id: '7',
      text: 'Current'
    }]);
    return <StaticStates>
        <ComponentStatesTable rowProps={[{
        label: 'Lowest level',
        props: {
          maxWidth: 150
        }
      }, {
        label: '2 items displayed',
        props: {
          maxWidth: 250
        }
      }, {
        label: '3 items displayed',
        props: {
          maxWidth: 350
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
          darkMode,
          ...props
        }) => {
          return <TestCellContainer darkMode={darkMode}>
                <Breadcrumbs items={items} aria-label="Breadcrumbs">
                  <Breadcrumbs.List cs={breadcrumbsListStencil({
                maxWidth: px2rem(props.maxWidth)
              })} overflowButton={<Breadcrumbs.OverflowButton aria-label="More links" />}>
                    {item => item.link ? <Breadcrumbs.Item>
                          <Breadcrumbs.Link href={item.link}>{item.text}</Breadcrumbs.Link>
                        </Breadcrumbs.Item> : <Breadcrumbs.CurrentItem>{item.text}</Breadcrumbs.CurrentItem>}
                  </Breadcrumbs.List>
                  <Breadcrumbs.Menu.Popper>
                    <Breadcrumbs.Menu.Card cs={{
                  maxWidth: px2rem(300),
                  maxHeight: px2rem(200)
                }}>
                      <Breadcrumbs.Menu.List>
                        {(item: Breadcrumb) => <Breadcrumbs.Menu.Item>{item.text}</Breadcrumbs.Menu.Item>}
                      </Breadcrumbs.Menu.List>
                    </Breadcrumbs.Menu.Card>
                  </Breadcrumbs.Menu.Popper>
                </Breadcrumbs>
              </TestCellContainer>;
        }}
        </ComponentStatesTable>
      </StaticStates>;
  }
}`,...m.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => {
    interface Breadcrumb {
      id: string;
      link?: string;
      text: string;
    }
    const [twoItems] = React.useState<Breadcrumb[]>([{
      id: '1',
      text: 'Home',
      link: '/'
    }, {
      id: '2',
      text: 'Current'
    }]);
    const [threeItems] = React.useState<Breadcrumb[]>([{
      id: '1',
      text: 'Home',
      link: '/'
    }, {
      id: '2',
      text: 'Second Link',
      link: '#'
    }, {
      id: '3',
      text: 'Current'
    }]);
    return <StaticStates>
        <ComponentStatesTable rowProps={[{
        label: 'Overflow with only 2 items total',
        props: {
          maxWidth: 150,
          items: twoItems
        }
      }, {
        label: 'Overflow with only 3 items total',
        props: {
          maxWidth: 250,
          items: threeItems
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
          darkMode,
          ...props
        }) => {
          return <TestCellContainer darkMode={darkMode}>
                <Breadcrumbs items={props.items} aria-label="Breadcrumbs">
                  <Breadcrumbs.List maxWidth={props.maxWidth} overflowButton={<Breadcrumbs.OverflowButton aria-label="More links" />}>
                    {item => item.link ? <Breadcrumbs.Item>
                          <Breadcrumbs.Link href={item.link}>{item.text}</Breadcrumbs.Link>
                        </Breadcrumbs.Item> : <Breadcrumbs.CurrentItem>{item.text}</Breadcrumbs.CurrentItem>}
                  </Breadcrumbs.List>
                  <Breadcrumbs.Menu.Popper>
                    <Breadcrumbs.Menu.Card cs={{
                  maxWidth: px2rem(300),
                  maxHeight: px2rem(200)
                }}>
                      <Breadcrumbs.Menu.List>
                        {(item: Breadcrumb) => <Breadcrumbs.Menu.Item>{item.text}</Breadcrumbs.Menu.Item>}
                      </Breadcrumbs.Menu.List>
                    </Breadcrumbs.Menu.Card>
                  </Breadcrumbs.Menu.Popper>
                </Breadcrumbs>
              </TestCellContainer>;
        }}
        </ComponentStatesTable>
      </StaticStates>;
  }
}`,...n.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <StaticStates>
        <ComponentStatesTable rowProps={[{
        label: 'Without truncation',
        props: {}
      }, {
        label: 'With Truncated items',
        props: {
          isTruncated: true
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
          darkMode,
          ...props
        }) => {
          return <TestCellContainer darkMode={darkMode}>
                <CanvasProvider dir="rtl">
                  <Breadcrumbs aria-label="Breadcrumbs">
                    <Breadcrumbs.List>
                      <Breadcrumbs.Item>
                        <Breadcrumbs.Link href="#">תנ״ך</Breadcrumbs.Link>
                      </Breadcrumbs.Item>
                      <Breadcrumbs.Item>
                        <Breadcrumbs.Link href="#" maxWidth={props.isTruncated ? 100 : undefined}>
                          משלי
                        </Breadcrumbs.Link>
                      </Breadcrumbs.Item>
                      <Breadcrumbs.CurrentItem maxWidth={props.isTruncated ? 100 : undefined}>
                        בני תורתי אל־תשכח ומצותי יצר לבך׃
                      </Breadcrumbs.CurrentItem>
                    </Breadcrumbs.List>
                  </Breadcrumbs>
                </CanvasProvider>
              </TestCellContainer>;
        }}
        </ComponentStatesTable>
      </StaticStates>;
  }
}`,...l.parameters?.docs?.source}}};const je=["DefaultStates","WithOverflowMenu","WithOverflowMenuHavingTwoItems","RTLStates"];export{d as DefaultStates,l as RTLStates,m as WithOverflowMenu,n as WithOverflowMenuHavingTwoItems,je as __namedExportsOrder,fe as default};
