import{j as t}from"./jsx-runtime-Bu6AqWCO.js";import{e as B}from"./index-IfJi-UCQ.js";import{T as d}from"./TestCellContainer-DxrgKEnH.js";import{e as M}from"./edit-CayjdVh_.js";import{t as A}from"./trash-BCozEPun.js";import{A as e}from"./ActionBar-3MThvsVD.js";import{S as l}from"./StaticStates-C_k2AB2a.js";import{C as p}from"./ComponentStatesTable-BJxE4d7i.js";import{a as f}from"./cs-Dd8HC6uL.js";import{p as r}from"./px2rem-C0KbprIx.js";import{P as u}from"./PrimaryButton-BMGwu1js.js";import{S}from"./SecondaryButton-CX0OggPO.js";import{c}from"./index-BOUtKXIx.js";import"./CanvasProvider-c2BPZ9qm.js";import"./palette-C5_1-fXM.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./padding-5dj7qfRs.js";import"./shape-VKa7qdny.js";import"./SystemIcon-BMoVjns7.js";import"./Svg-Cy_YpL17.js";import"./components-RKAKTu-n.js";import"./useListItemRegister-B8I2ZRXX.js";import"./index-BDZ5T_cP.js";import"./index-CDT9hUPM.js";import"./models-CHTjB2ql.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./useMount-CAK2BN3_.js";import"./useOverflowListItemMeasure-DRpG-PxZ.js";import"./bundle.esm-C4XAbbi1.js";import"./Menu-YgjysiRx.js";import"./getTransformFromPlacement-BCTotoVu.js";import"./useDisclosureModel-ySjWLcPL.js";import"./useTooltip-DKDD0uGM.js";import"./mergeStyles-BnWWTFNq.js";import"./Box-BCoC-v30.js";import"./index-J-LHz1mZ.js";import"./flex-DqxAu2BL.js";import"./grid-BOUhpstp.js";import"./gap-BWoDSg_j.js";import"./useCloseOnEscape-iIa1eIpa.js";import"./Popper-BqYJjvcq.js";import"./isElementRTL-lizwOp5U.js";import"./Card-CfJjQrDN.js";import"./Text-CMBdxoI4.js";import"./cornerShape-EDRPZOzF.js";import"./OverflowTooltip-D9W3UZ0y.js";import"./useListItemRovingFocus-Cfi2Nstv.js";import"./useListItemSelect-GWXeP4tt.js";import"./useReturnFocus-CjpqtScl.js";import"./useFocusRedirect-D-Ei1gg_.js";import"./check-Cl2_T5pt.js";import"./usePopupTarget-nA7R1HZy.js";import"./chevron-right-small-iNJ6SysK.js";import"./related-actions-B-wI4WYN.js";import"./useOverflowListTarget-B9d1VDUZ.js";import"./BaseButton-Dd1qvSQB.js";import"./Button-CYVjs8LF.js";const yt={title:"Testing/Buttons/ActionBar",component:e,parameters:{chromatic:{disable:!1}}},g=f({background:c.bg.alt.default,position:"relative",height:r(120),marginBlockEnd:r(12),color:c.fg.default}),n={render:()=>t.jsx(l,{children:t.jsx(p,{rowProps:[{label:"With Absolute Positioning",props:{position:"absolute"}},{label:"With Relative Positioning",props:{position:"relative"}}],columnProps:[{label:"Light Mode",props:{}},{label:"Dark Mode",props:{dataColorMode:"dark"}}],children:({dataColorMode:i,...o})=>t.jsxs("div",{"data-color-mode":i,className:g,children:[t.jsx("p",{style:{padding:r(12)},children:"Outer Block"}),t.jsx(e,{children:t.jsxs(e.List,{...o,children:[t.jsx(u,{children:"First Action"}),t.jsx(S,{children:"Second Action"})]})})]})})})},j=()=>t.jsx(l,{children:t.jsx(p,{rowProps:[{label:"Icon-only items",props:{}},{label:"Icon-only items (small)",props:{size:"small"}}],columnProps:[{label:"Light Mode",props:{}},{label:"Dark Mode",props:{darkMode:!0}}],children:({darkMode:i,size:o})=>t.jsx(d,{darkMode:i,children:t.jsx(e,{children:t.jsxs(e.List,{position:"relative",children:[t.jsx(e.Item,{icon:M,"aria-label":"Edit",size:o}),t.jsx(e.Item,{icon:A,"aria-label":"Delete",size:o})]})})})})}),a={render:()=>t.jsx(j,{})},s={render:()=>{const[i]=B.useState([{id:"first",text:"First"},{id:"second",text:"Second"},{id:"third",text:"Third"},{id:"fourth",text:"Fourth"},{id:"fifth",text:"Fifth"}]);return t.jsx(l,{children:t.jsx(p,{rowProps:[{label:"Default Action Bar",props:{}},{label:"Default Action Bar (400px width container)",props:{containerWidth:400}},{label:"Default Action Bar (280px width container)",props:{containerWidth:280}},{label:"Minimum Visible Items (as 1 button)",props:{maximumVisible:1}},{label:"Custom Number Visible Items (as 4 button)",props:{maximumVisible:2}},{label:"Maximum Visible Items (as 5 buttons)",props:{maximumVisible:i.length,containerWidth:560}},{label:"Maximum Visible Items (400px width)",props:{maximumVisible:i.length,containerWidth:400}},{label:"Maximum Visible Items (280px width)",props:{maximumVisible:i.length,containerWidth:280}}],columnProps:[{label:"Light Mode",props:{}},{label:"Dark Mode",props:{darkMode:!0}}],children:({darkMode:o,containerWidth:x,maximumVisible:h})=>t.jsx(d,{darkMode:o,children:t.jsxs(e,{items:i,maximumVisible:h,children:[t.jsx(e.List,{position:"relative",overflowButton:t.jsx(e.OverflowButton,{"aria-label":"More actions"}),cs:{width:r(x)},children:(m,b)=>t.jsx(e.Item,{as:b===0?u:void 0,children:m.text})}),t.jsx(e.Menu.Popper,{children:t.jsx(e.Menu.Card,{cs:{maxWidth:r(300),maxHeight:r(200)},children:t.jsx(e.Menu.List,{children:m=>t.jsx(e.Menu.Item,{children:m.text})})})})]})})})})}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <StaticStates>
      <ComponentStatesTable rowProps={[{
      label: 'With Absolute Positioning',
      props: {
        position: 'absolute'
      }
    }, {
      label: 'With Relative Positioning',
      props: {
        position: 'relative'
      }
    }]} columnProps={[{
      label: 'Light Mode',
      props: {}
    }, {
      label: 'Dark Mode',
      props: {
        dataColorMode: 'dark'
      }
    }]}>
        {({
        dataColorMode,
        ...props
      }) => <div data-color-mode={dataColorMode} className={containerStyle}>
            <p style={{
          padding: px2rem(12)
        }}>Outer Block</p>
            <ActionBar>
              <ActionBar.List {...props}>
                <PrimaryButton>First Action</PrimaryButton>
                <SecondaryButton>Second Action</SecondaryButton>
              </ActionBar.List>
            </ActionBar>
          </div>}
      </ComponentStatesTable>
    </StaticStates>
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <ActionBarIconOnlyTest />
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [items] = React.useState<MyActionItem[]>([{
      id: 'first',
      text: 'First'
    }, {
      id: 'second',
      text: 'Second'
    }, {
      id: 'third',
      text: 'Third'
    }, {
      id: 'fourth',
      text: 'Fourth'
    }, {
      id: 'fifth',
      text: 'Fifth'
    }]);
    return <StaticStates>
        <ComponentStatesTable rowProps={[{
        label: 'Default Action Bar',
        props: {}
      }, {
        label: 'Default Action Bar (400px width container)',
        props: {
          containerWidth: 400
        }
      }, {
        label: 'Default Action Bar (280px width container)',
        props: {
          containerWidth: 280
        }
      }, {
        label: 'Minimum Visible Items (as 1 button)',
        props: {
          maximumVisible: 1
        }
      }, {
        label: 'Custom Number Visible Items (as 4 button)',
        props: {
          maximumVisible: 2
        }
      }, {
        label: 'Maximum Visible Items (as 5 buttons)',
        props: {
          maximumVisible: items.length,
          containerWidth: 560
        }
      }, {
        label: 'Maximum Visible Items (400px width)',
        props: {
          maximumVisible: items.length,
          containerWidth: 400
        }
      }, {
        label: 'Maximum Visible Items (280px width)',
        props: {
          maximumVisible: items.length,
          containerWidth: 280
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
          containerWidth,
          maximumVisible
        }) => <TestCellContainer darkMode={darkMode}>
              <ActionBar items={items} maximumVisible={maximumVisible}>
                <ActionBar.List position="relative" overflowButton={<ActionBar.OverflowButton aria-label="More actions" />} cs={{
              width: px2rem(containerWidth)
            }}>
                  {(item: MyActionItem, index: number) => <ActionBar.Item as={index === 0 ? PrimaryButton : undefined}>
                      {item.text}
                    </ActionBar.Item>}
                </ActionBar.List>
                <ActionBar.Menu.Popper>
                  <ActionBar.Menu.Card cs={{
                maxWidth: px2rem(300),
                maxHeight: px2rem(200)
              }}>
                    <ActionBar.Menu.List>
                      {(item: MyActionItem) => <ActionBar.Menu.Item>{item.text}</ActionBar.Menu.Item>}
                    </ActionBar.Menu.List>
                  </ActionBar.Menu.Card>
                </ActionBar.Menu.Popper>
              </ActionBar>
            </TestCellContainer>}
        </ComponentStatesTable>
      </StaticStates>;
  }
}`,...s.parameters?.docs?.source}}};const Ct=["ActionBarStates","ActionBarIconOnlyStates","ActionBarWithOverflowMenuStates"];export{a as ActionBarIconOnlyStates,n as ActionBarStates,s as ActionBarWithOverflowMenuStates,Ct as __namedExportsOrder,yt as default};
