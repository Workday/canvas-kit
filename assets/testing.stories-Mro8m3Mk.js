import{j as e}from"./jsx-runtime-Bu6AqWCO.js";import{R as $}from"./index-BDZ5T_cP.js";import{r as V}from"./index-IfJi-UCQ.js";import{T as f}from"./TestCellContainer-DxrgKEnH.js";import{I as q}from"./IframeTest-d9W-W2XW.js";import{u as n}from"./useModalModel--pNUat8n.js";import{u as P}from"./getTransformFromPlacement-BCTotoVu.js";import{u as I}from"./useInitialFocus-DZ_oxjeU.js";import{u as H}from"./useCloseOnEscape-iIa1eIpa.js";import{M as o}from"./Modal-Dg5CXbzA.js";import{D as s}from"./DeleteButton-D4x1aDXQ.js";import{P as a}from"./Popup-D6HAq0au.js";import{C as k}from"./CanvasProvider-c2BPZ9qm.js";import{e as z}from"./external-link-BxWb1Wsv.js";import{P as b}from"./PrimaryButton-BMGwu1js.js";import{B as R}from"./Box-BCoC-v30.js";import{R as U,a as O}from"./RadioGroup-DG5rdeXG.js";import{T}from"./Tooltip-Dv-2SiJO.js";import{F as D}from"./Flex-ZENNooha.js";import{g as w}from"./gap-BWoDSg_j.js";import{p as G}from"./padding-5dj7qfRs.js";import{p as J}from"./px2rem-C0KbprIx.js";import{a as Q}from"./cs-Dd8HC6uL.js";import"./index-CDT9hUPM.js";import"./shape-VKa7qdny.js";import"./index-BOUtKXIx.js";import"./Popper-BqYJjvcq.js";import"./components-RKAKTu-n.js";import"./isElementRTL-lizwOp5U.js";import"./useModalityType-vKGNJOLb.js";import"./models-CHTjB2ql.js";import"./useReturnFocus-CjpqtScl.js";import"./useFocusTrap-CZYqusq2.js";import"./useDisclosureModel-ySjWLcPL.js";import"./useUniqueId-BoA5684E.js";import"./useConstant-B_SD0x5s.js";import"./mergeStyles-BnWWTFNq.js";import"./flex-DqxAu2BL.js";import"./grid-BOUhpstp.js";import"./useMount-CAK2BN3_.js";import"./BaseButton-Dd1qvSQB.js";import"./SystemIcon-BMoVjns7.js";import"./Svg-Cy_YpL17.js";import"./Button-CYVjs8LF.js";import"./Card-CfJjQrDN.js";import"./Text-CMBdxoI4.js";import"./cornerShape-EDRPZOzF.js";import"./size-CZPPovtQ.js";import"./SecondaryButton-CX0OggPO.js";import"./TertiaryButton-Cs1n3Wv1.js";import"./x-DZMR_id7.js";import"./usePopupTarget-nA7R1HZy.js";import"./palette-C5_1-fXM.js";import"./emotion-element-699e6908.browser.esm-DU6iOMp9.js";import"./index-J-LHz1mZ.js";import"./LabelText-C67Q5SIC.js";import"./focusRing-DlTlUbGW.js";import"./types-DXdjelYI.js";import"./useTooltip-DKDD0uGM.js";const S=()=>{const t=n(),l=P(),r=()=>{console.log("Delete Item")};return I(l),H(l),e.jsx(e.Fragment,{children:e.jsxs(o,{model:t,children:[e.jsx(o.Target,{as:s,children:"Delete Item"}),e.jsx(o.Overlay,{children:e.jsxs(o.Card,{children:[e.jsx(o.CloseIcon,{"aria-label":"Close"}),e.jsx(o.Heading,{children:"Delete Item"}),e.jsxs(o.Body,{children:[e.jsx("p",{children:"Are you sure you want to delete the item?"}),e.jsxs(a,{model:l,children:[e.jsxs(a.ButtonGroup,{children:[e.jsx(a.CloseButton,{children:"Cancel"}),e.jsx(a.Target,{as:s,children:"Yes, Delete"})]}),e.jsx(a.Popper,{children:e.jsxs(a.Card,{children:[e.jsx(a.CloseIcon,{"aria-label":"Close"}),e.jsx(a.Heading,{children:"Really Delete Item"}),e.jsxs(a.Body,{children:[e.jsx("p",{children:"Are you sure you'd like to delete the item titled 'My Item'?"}),e.jsxs(a.ButtonGroup,{children:[e.jsx(a.CloseButton,{children:"Cancel"}),e.jsx(a.CloseButton,{as:s,onClick:d=>{t.events.hide(d),r()},children:"Yes, Really Delete"})]})]})]})})]})]})]})})]})})};S.__RAW__=`import {DeleteButton} from '@workday/canvas-kit-react/button';
import {Modal, useModalModel} from '@workday/canvas-kit-react/modal';
import {
  Popup,
  useCloseOnEscape,
  useCloseOnOutsideClick,
  usePopupModel,
} from '@workday/canvas-kit-react/popup';

export const ModalWithPopup = () => {
  const modal = useModalModel();
  const popup = usePopupModel();

  const handleDelete = () => {
    console.log('Delete Item');
  };

  useCloseOnOutsideClick(popup);
  useCloseOnEscape(popup);

  return (
    <>
      <Modal model={modal}>
        <Modal.Target as={DeleteButton}>Delete Item</Modal.Target>
        <Modal.Overlay>
          <Modal.Card>
            <Modal.CloseIcon aria-label="Close" />
            <Modal.Heading>Delete Item</Modal.Heading>
            <Modal.Body>
              <p>Are you sure you want to delete the item?</p>
              <Popup model={popup}>
                <Popup.ButtonGroup>
                  <Popup.CloseButton>Cancel</Popup.CloseButton>
                  <Popup.Target as={DeleteButton}>Yes, Delete</Popup.Target>
                </Popup.ButtonGroup>
                <Popup.Popper>
                  <Popup.Card>
                    <Popup.CloseIcon aria-label="Close" />
                    <Popup.Heading>Really Delete Item</Popup.Heading>
                    <Popup.Body>
                      <p>Are you sure you'd like to delete the item titled 'My Item'?</p>
                      <Popup.ButtonGroup>
                        <Popup.CloseButton>Cancel</Popup.CloseButton>
                        <Popup.CloseButton
                          as={DeleteButton}
                          onClick={event => {
                            modal.events.hide(event);
                            handleDelete();
                          }}
                        >
                          Yes, Really Delete
                        </Popup.CloseButton>
                      </Popup.ButtonGroup>
                    </Popup.Body>
                  </Popup.Card>
                </Popup.Popper>
              </Popup>
            </Modal.Body>
          </Modal.Card>
        </Modal.Overlay>
      </Modal>
    </>
  );
};
`;const W=()=>{const t=n(),l=P(),r=()=>{console.log("Delete Item")};return I(l),H(l),e.jsx(k,{dir:"rtl",children:e.jsxs(o,{model:t,children:[e.jsx(o.Target,{as:s,children:"Delete Item"}),e.jsx(o.Overlay,{children:e.jsxs(o.Card,{children:[e.jsx(o.CloseIcon,{"aria-label":"Close"}),e.jsx(o.Heading,{children:"Delete Item"}),e.jsxs(o.Body,{children:[e.jsx("p",{children:"Are you sure you want to delete the item?"}),e.jsxs(a,{model:l,children:[e.jsxs(a.ButtonGroup,{children:[e.jsx(a.CloseButton,{children:"Cancel"}),e.jsx(a.Target,{as:s,children:"Yes, Delete"})]}),e.jsx(a.Popper,{children:e.jsxs(a.Card,{children:[e.jsx(a.CloseIcon,{"aria-label":"Close"}),e.jsx(a.Heading,{children:"Really Delete Item"}),e.jsxs(a.Body,{children:[e.jsx("p",{children:"Are you sure you'd like to delete the item titled 'My Item'?"}),e.jsxs(a.ButtonGroup,{children:[e.jsx(a.CloseButton,{children:"Cancel"}),e.jsx(a.CloseButton,{as:s,onClick:d=>{t.events.hide(d),r()},children:"Yes, Really Delete"})]})]})]})})]})]})]})})]})})};W.__RAW__=`import {DeleteButton} from '@workday/canvas-kit-react/button';
import {CanvasProvider} from '@workday/canvas-kit-react/common';
import {Flex} from '@workday/canvas-kit-react/layout';
import {Modal, useModalModel} from '@workday/canvas-kit-react/modal';
import {
  Popup,
  useCloseOnEscape,
  useCloseOnOutsideClick,
  usePopupModel,
} from '@workday/canvas-kit-react/popup';
import {system} from '@workday/canvas-tokens-web';

export const ModalWithPopupRTL = () => {
  const modal = useModalModel();
  const popup = usePopupModel();

  const handleDelete = () => {
    console.log('Delete Item');
  };

  useCloseOnOutsideClick(popup);
  useCloseOnEscape(popup);

  return (
    <CanvasProvider dir="rtl">
      <Modal model={modal}>
        <Modal.Target as={DeleteButton}>Delete Item</Modal.Target>
        <Modal.Overlay>
          <Modal.Card>
            <Modal.CloseIcon aria-label="Close" />
            <Modal.Heading>Delete Item</Modal.Heading>
            <Modal.Body>
              <p>Are you sure you want to delete the item?</p>
              <Popup model={popup}>
                <Popup.ButtonGroup>
                  <Popup.CloseButton>Cancel</Popup.CloseButton>
                  <Popup.Target as={DeleteButton}>Yes, Delete</Popup.Target>
                </Popup.ButtonGroup>
                <Popup.Popper>
                  <Popup.Card>
                    <Popup.CloseIcon aria-label="Close" />
                    <Popup.Heading>Really Delete Item</Popup.Heading>
                    <Popup.Body>
                      <p>Are you sure you'd like to delete the item titled 'My Item'?</p>
                      <Popup.ButtonGroup>
                        <Popup.CloseButton>Cancel</Popup.CloseButton>
                        <Popup.CloseButton
                          as={DeleteButton}
                          onClick={event => {
                            modal.events.hide(event);
                            handleDelete();
                          }}
                        >
                          Yes, Really Delete
                        </Popup.CloseButton>
                      </Popup.ButtonGroup>
                    </Popup.Body>
                  </Popup.Card>
                </Popup.Popper>
              </Popup>
            </Modal.Body>
          </Modal.Card>
        </Modal.Overlay>
      </Modal>
    </CanvasProvider>
  );
};
`;const A=()=>{const t=n(),l=()=>{console.log("License Acknowledged")},r=()=>{console.log("Cancel clicked")};return e.jsxs(k,{dir:"rtl",children:[e.jsx(b,{onClick:()=>t.events.show(),children:"פתח רישיון"}),e.jsx(o,{model:t,children:e.jsx(o.Overlay,{children:e.jsxs(o.Card,{children:[e.jsx(o.CloseIcon,{"aria-label":"Close"}),e.jsx(o.Heading,{children:"MIT License"}),e.jsx(o.Body,{children:e.jsx(R,{as:"p",cs:{marginBlock:"0"},children:'בזאת ניתנת רשות, ללא תשלום, לכל אדם לקבל עותק של תוכנה זו וקבצי התיעוד הנלווים ("התוכנה").'})}),e.jsxs(o.ButtonGroup,{children:[e.jsx(o.CloseButton,{onClick:r,children:"לְבַטֵל"}),e.jsx(o.CloseButton,{as:b,onClick:l,icon:z,iconPosition:"end",shouldMirrorIconInRTL:!0,children:"לְהוֹדוֹת"})]})]})})})]})};A.__RAW__=`import {PrimaryButton} from '@workday/canvas-kit-react/button';
import {CanvasProvider} from '@workday/canvas-kit-react/common';
import {Box, Flex} from '@workday/canvas-kit-react/layout';
import {Modal, useModalModel} from '@workday/canvas-kit-react/modal';
import {externalLinkIcon} from '@workday/canvas-system-icons-web';
import {system} from '@workday/canvas-tokens-web';

export const NoTargetRTL = () => {
  const model = useModalModel();
  const handleAcknowledge = () => {
    console.log('License Acknowledged');
  };

  const handleCancel = () => {
    console.log('Cancel clicked');
  };

  return (
    <CanvasProvider dir="rtl">
      <PrimaryButton onClick={() => model.events.show()}>פתח רישיון</PrimaryButton>
      <Modal model={model}>
        <Modal.Overlay>
          <Modal.Card>
            <Modal.CloseIcon aria-label="Close" />
            <Modal.Heading>MIT License</Modal.Heading>
            <Modal.Body>
              <Box as="p" cs={{marginBlock: '0'}}>
                בזאת ניתנת רשות, ללא תשלום, לכל אדם לקבל עותק של תוכנה זו וקבצי התיעוד הנלווים
                ("התוכנה").
              </Box>
            </Modal.Body>
            <Modal.ButtonGroup>
              <Modal.CloseButton onClick={handleCancel}>לְבַטֵל</Modal.CloseButton>
              <Modal.CloseButton
                as={PrimaryButton}
                onClick={handleAcknowledge}
                icon={externalLinkIcon}
                iconPosition="end"
                shouldMirrorIconInRTL
              >
                לְהוֹדוֹת
              </Modal.CloseButton>
            </Modal.ButtonGroup>
          </Modal.Card>
        </Modal.Overlay>
      </Modal>
    </CanvasProvider>
  );
};
`;const L=()=>{const t=n(),l=()=>{console.log("Delete Item")};return e.jsxs(o,{model:t,children:[e.jsx(o.Target,{as:s,children:"Delete Item"}),e.jsx(o.Overlay,{children:e.jsxs(o.Card,{children:[e.jsx(o.CloseIcon,{"aria-label":"Close"}),e.jsx(o.Heading,{children:"Delete Item"}),e.jsxs(o.Body,{children:[e.jsx("p",{children:"Are you sure you want to delete the item?"}),e.jsxs(o.ButtonGroup,{children:[e.jsx(o.CloseButton,{children:"Cancel"}),e.jsxs(o,{children:[e.jsx(o.Target,{as:s,children:"Yes, Delete"}),e.jsx(o.Overlay,{children:e.jsxs(o.Card,{children:[e.jsx(o.CloseIcon,{"aria-label":"Close"}),e.jsx(o.Heading,{children:"Really Delete Item"}),e.jsxs(o.Body,{children:[e.jsxs("p",{children:["Are you ",e.jsx("em",{children:"really"})," sure you want to delete the item?"]}),e.jsxs(o.ButtonGroup,{children:[e.jsx(o.CloseButton,{children:"Cancel"}),e.jsx(o.CloseButton,{as:s,onClick:r=>{t.events.hide(r),l()},children:"Yes, Really Delete"})]})]})]})})]})]})]})]})})]})};L.__RAW__=`import {DeleteButton} from '@workday/canvas-kit-react/button';
import {Modal, useModalModel} from '@workday/canvas-kit-react/modal';

export const StackedModals = () => {
  const model = useModalModel();

  const handleDelete = () => {
    console.log('Delete Item');
  };

  return (
    <Modal model={model}>
      <Modal.Target as={DeleteButton}>Delete Item</Modal.Target>
      <Modal.Overlay>
        <Modal.Card>
          <Modal.CloseIcon aria-label="Close" />
          <Modal.Heading>Delete Item</Modal.Heading>
          <Modal.Body>
            <p>Are you sure you want to delete the item?</p>
            <Modal.ButtonGroup>
              <Modal.CloseButton>Cancel</Modal.CloseButton>
              <Modal>
                <Modal.Target as={DeleteButton}>Yes, Delete</Modal.Target>
                <Modal.Overlay>
                  <Modal.Card>
                    <Modal.CloseIcon aria-label="Close" />
                    <Modal.Heading>Really Delete Item</Modal.Heading>
                    <Modal.Body>
                      <p>
                        Are you <em>really</em> sure you want to delete the item?
                      </p>
                      <Modal.ButtonGroup>
                        <Modal.CloseButton>Cancel</Modal.CloseButton>
                        <Modal.CloseButton
                          as={DeleteButton}
                          onClick={event => {
                            model.events.hide(event);
                            handleDelete();
                          }}
                        >
                          Yes, Really Delete
                        </Modal.CloseButton>
                      </Modal.ButtonGroup>
                    </Modal.Body>
                  </Modal.Card>
                </Modal.Overlay>
              </Modal>
            </Modal.ButtonGroup>
          </Modal.Body>
        </Modal.Card>
      </Modal.Overlay>
    </Modal>
  );
};
`;const _=()=>{const[t,l]=V.useState("");return e.jsxs(o,{children:[e.jsx(o.Target,{children:"With Radio Buttons"}),e.jsx(o.Overlay,{children:e.jsxs(o.Card,{children:[e.jsx(o.CloseIcon,{"aria-label":"Close"}),e.jsx(o.Heading,{children:"Select Item"}),e.jsx(o.Body,{children:e.jsxs(U,{name:"contact","data-testid":"radiogroup",value:t,onChange:r=>l(String(r)),children:[e.jsx(O,{id:"1",value:"email",label:"E-mail"}),e.jsx(O,{id:"2",value:"phone",label:"Phone"})]})})]})})]})};_.__RAW__=`import * as React from 'react';

import {Modal} from '@workday/canvas-kit-react/modal';
import {Radio, RadioGroup} from '@workday/canvas-kit-react/radio';

// TODO: Use a not deprecated radio button
export const WithRadioButtons = () => {
  const [value, setValue] = React.useState('');

  return (
    <Modal>
      <Modal.Target>With Radio Buttons</Modal.Target>
      <Modal.Overlay>
        <Modal.Card>
          <Modal.CloseIcon aria-label="Close" />
          <Modal.Heading>Select Item</Modal.Heading>
          <Modal.Body>
            <RadioGroup
              name="contact"
              data-testid="radiogroup"
              value={value}
              onChange={value => setValue(String(value))}
            >
              <Radio id="1" value="email" label="E-mail" />
              <Radio id="2" value="phone" label="Phone" />
            </RadioGroup>
          </Modal.Body>
        </Modal.Card>
      </Modal.Overlay>
    </Modal>
  );
};
`;const F=()=>{const t=n(),l=P(),r=P(),d=K=>t.events.hide(K);return I(l),e.jsxs(e.Fragment,{children:[e.jsxs(o,{model:t,children:[e.jsx(o.Target,{children:"Open Modal"}),e.jsx(o.Overlay,{children:e.jsxs(o.Card,{cs:{width:"auto"},children:[e.jsx(o.CloseIcon,{"aria-label":"Close"}),e.jsx(o.Heading,{children:"Open Modal"}),e.jsxs(o.Body,{children:[e.jsx("p",{children:"Open a hidable and non-hidable popups"}),e.jsxs(o.ButtonGroup,{children:[e.jsx(T,{title:"Not so sure",type:"muted",children:e.jsx(a.CloseButton,{onClick:d,children:"Cancel"})}),e.jsx(a.Target,{model:l,children:"Hidable Popup"}),e.jsx(a.Target,{model:r,children:"Non-hidable Popup"})]})]})]})})]}),e.jsx(a,{model:l,children:e.jsx(a.Popper,{children:e.jsxs(a.Card,{children:[e.jsx(a.CloseIcon,{"aria-label":"Close"}),e.jsx(a.Heading,{children:"Hidable Popup"}),e.jsxs(a.Body,{children:[e.jsx("p",{children:"Pressing 'OK' will close the modal"}),e.jsx(o.ButtonGroup,{children:e.jsx(T,{placement:"left",title:"Really, Really, Really, Really, Really sure",type:"muted",children:e.jsx(a.CloseButton,{onClick:d,children:"OK"})})})]})]})})}),e.jsx(a,{model:r,children:e.jsx(a.Popper,{children:e.jsxs(a.Card,{children:[e.jsx(a.CloseIcon,{"aria-label":"Close"}),e.jsx(a.Heading,{children:"Non-hidable Popup"}),e.jsxs(a.Body,{children:[e.jsx("p",{children:"Pressing 'OK' will close the modal"}),e.jsx(o.ButtonGroup,{children:e.jsx(T,{placement:"left",title:"Really, Really, Really, Really, Really sure",type:"muted",children:e.jsx(a.CloseButton,{onClick:d,children:"OK"})})})]})]})})})]})};F.__RAW__=`import * as React from 'react';

import {Modal, useModalModel} from '@workday/canvas-kit-react/modal';
import {Popup, useCloseOnOutsideClick, usePopupModel} from '@workday/canvas-kit-react/popup';
import {Tooltip} from '@workday/canvas-kit-react/tooltip';

export const WithTooltips = () => {
  const modal = useModalModel();
  const popup1 = usePopupModel();
  const popup2 = usePopupModel();
  const closeModal = (event: React.MouseEvent) => modal.events.hide(event);

  useCloseOnOutsideClick(popup1);

  return (
    <>
      <Modal model={modal}>
        <Modal.Target>Open Modal</Modal.Target>
        <Modal.Overlay>
          <Modal.Card cs={{width: 'auto'}}>
            <Modal.CloseIcon aria-label="Close" />
            <Modal.Heading>Open Modal</Modal.Heading>
            <Modal.Body>
              <p>Open a hidable and non-hidable popups</p>
              <Modal.ButtonGroup>
                <Tooltip title="Not so sure" type="muted">
                  <Popup.CloseButton onClick={closeModal}>Cancel</Popup.CloseButton>
                </Tooltip>
                <Popup.Target model={popup1}>Hidable Popup</Popup.Target>
                <Popup.Target model={popup2}>Non-hidable Popup</Popup.Target>
              </Modal.ButtonGroup>
            </Modal.Body>
          </Modal.Card>
        </Modal.Overlay>
      </Modal>
      <Popup model={popup1}>
        <Popup.Popper>
          <Popup.Card>
            <Popup.CloseIcon aria-label="Close" />
            <Popup.Heading>Hidable Popup</Popup.Heading>
            <Popup.Body>
              <p>Pressing 'OK' will close the modal</p>
              <Modal.ButtonGroup>
                <Tooltip
                  placement="left"
                  title="Really, Really, Really, Really, Really sure"
                  type="muted"
                >
                  <Popup.CloseButton onClick={closeModal}>OK</Popup.CloseButton>
                </Tooltip>
              </Modal.ButtonGroup>
            </Popup.Body>
          </Popup.Card>
        </Popup.Popper>
      </Popup>
      <Popup model={popup2}>
        <Popup.Popper>
          <Popup.Card>
            <Popup.CloseIcon aria-label="Close" />
            <Popup.Heading>Non-hidable Popup</Popup.Heading>
            <Popup.Body>
              <p>Pressing 'OK' will close the modal</p>
              <Modal.ButtonGroup>
                <Tooltip
                  placement="left"
                  title="Really, Really, Really, Really, Really sure"
                  type="muted"
                >
                  <Popup.CloseButton onClick={closeModal}>OK</Popup.CloseButton>
                </Tooltip>
              </Modal.ButtonGroup>
            </Popup.Body>
          </Popup.Card>
        </Popup.Popper>
      </Popup>
    </>
  );
};
`;const ro={title:"Testing/Popups/Modal",component:o,parameters:{chromatic:{pauseAnimationAtEnd:!0}}},i={render:()=>e.jsxs(e.Fragment,{children:[e.jsxs(o,{children:[e.jsx(o.Target,{as:s,children:"Delete Item"}),e.jsx(o.Overlay,{children:e.jsxs(o.Card,{children:[e.jsx(o.CloseIcon,{"aria-label":"Close"}),e.jsx(o.Heading,{children:"Delete Item"}),e.jsxs(o.Body,{children:[e.jsx("p",{children:"Are you sure you want to delete the item?"}),e.jsxs(D,{cs:{gap:w.md},children:[e.jsx(o.CloseButton,{as:s,children:"Delete"}),e.jsx(o.CloseButton,{children:"Cancel"})]})]})]})})]}),e.jsx("p",{children:"The content below should be hidden from assistive technology while the modal is open."}),e.jsx("p",{children:e.jsx("a",{href:"#",children:"Link"})}),e.jsx("button",{type:"button",children:"Button"}),e.jsx("p",{tabIndex:0,children:"Focusable div"}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"text",children:"Text input"}),e.jsx("input",{type:"text",id:"text"})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"radio",children:"Radio"})," ",e.jsx("input",{type:"radio",id:"radio"})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"check",children:"Checkbox"}),e.jsx("input",{type:"checkbox"})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"textarea",children:"Text area"}),e.jsx("textarea",{id:"textarea"})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"pet-select",children:"Choose a pet:"}),e.jsxs("select",{name:"pets",id:"pet-select",children:[e.jsx("option",{value:"",children:"Please choose an option"}),e.jsx("option",{value:"dog",children:"Dog"}),e.jsx("option",{value:"cat",children:"Cat"}),e.jsx("option",{value:"hamster",children:"Hamster"}),e.jsx("option",{value:"parrot",children:"Parrot"}),e.jsx("option",{value:"spider",children:"Spider"}),e.jsx("option",{value:"goldfish",children:"Goldfish"})]})]}),e.jsx("div",{children:e.jsx("iframe",{title:"iframe test",src:"/",width:"300",height:"300"})})]})},p={render:_},c={render:L},u={render:S},m={render:W},h={render:A},x={render:F},M={render:q},X=()=>{const t=e.jsx("div",{style:{color:"white",zIndex:1,position:"relative"},children:"This text should be invisible if the Modal is rendering correctly. It is white text on a white background. The Popup Stack should set up the zIndex of the Modal's overlay. If rendered incorrectly, the text will be visible on top of the overlay."});return $.createPortal(t,document.body)},E=({darkMode:t})=>{const l=n({initialVisibility:"visible"});return e.jsxs(f,{darkMode:t,children:[e.jsx(X,{}),e.jsx(o,{model:l,children:e.jsx(o.Overlay,{cs:{animation:"none"},"data-color-mode":t?"dark":void 0,children:e.jsxs(o.Card,{cs:{animation:"none"},children:[e.jsx(o.CloseIcon,{"aria-label":"Close"}),e.jsx(o.Heading,{children:"Small Width Modal"}),e.jsx(o.Body,{children:e.jsx(R,{as:"p",cs:{marginBlock:"0"},children:"This modal should appear on the bottom of the screen for mobile devices. Chromatic uses a version of Chrome that makes it appear on the top and is a known issue."})}),e.jsxs(D,{cs:{gap:w.md,padding:G.xs},children:[e.jsx(o.CloseButton,{as:b,children:"Delete"}),e.jsx(o.CloseButton,{children:"Cancel"})]})]})})})]})},C={parameters:{chromatic:{disable:!1,viewports:[320,1200]}},render:()=>e.jsx(E,{})},j={parameters:{chromatic:{disable:!1,viewports:[320,1200]}},render:()=>e.jsx(E,{darkMode:!0})},N=({darkMode:t})=>{const l=n({initialVisibility:"visible"});return e.jsx(f,{darkMode:t,children:e.jsx(k,{dir:"rtl",children:e.jsxs(o,{model:l,children:[e.jsx(o.Target,{cs:{display:"none"}}),e.jsx(o.Overlay,{cs:{animation:"none"},"data-color-mode":t?"dark":void 0,children:e.jsxs(o.Card,{cs:{animation:"none",width:J(300)},children:[e.jsx(o.CloseIcon,{"aria-label":""}),e.jsx(o.Heading,{children:"למחוק פריט"}),e.jsx(o.Body,{children:"האם ברצונך למחוק פריט זה"})]})})]})})})},y={parameters:{chromatic:{disable:!1}},render:()=>e.jsx(N,{})},B={parameters:{chromatic:{disable:!1}},render:()=>e.jsx(N,{darkMode:!0})},Z=Q({"--cnvs-brand-primary-base":"purple","--cnvs-brand-primary-accent":"turquoise","--cnvs-brand-focus":"turquoise","--cnvs-brand-alert-inner":"coral","--cnvs-brand-error-inner":"crimson","--cnvs-brand-success-base":"aquamarine","--cnvs-brand-neutral-base":"gray"}),Y=({darkMode:t})=>{const l=n({initialVisibility:"visible"});return e.jsx(f,{darkMode:t,children:e.jsx(k,{children:e.jsx(o,{model:l,children:e.jsx(o.Overlay,{cs:{animation:"none"},className:Z,"data-color-mode":t?"dark":void 0,children:e.jsxs(o.Card,{cs:{animation:"none"},children:[e.jsx(o.CloseIcon,{"aria-label":"Close"}),e.jsx(o.Heading,{children:"MIT License"}),e.jsx(o.Body,{children:e.jsx(R,{as:"p",cs:{marginBlock:"0"},children:'Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software").'})}),e.jsxs(D,{cs:{gap:w.md,padding:G.xs},children:[e.jsx(o.CloseButton,{as:b,children:"Acknowledge"}),e.jsx(o.CloseButton,{children:"Cancel"})]})]})})})})})},g={parameters:{chromatic:{disable:!1}},render:()=>e.jsx(Y,{})},v={parameters:{chromatic:{disable:!1}},render:()=>e.jsx(Y,{darkMode:!0})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <>
        <Modal>
          <Modal.Target as={DeleteButton}>Delete Item</Modal.Target>
          <Modal.Overlay>
            <Modal.Card>
              <Modal.CloseIcon aria-label="Close" />
              <Modal.Heading>Delete Item</Modal.Heading>
              <Modal.Body>
                <p>Are you sure you want to delete the item?</p>
                <Flex cs={{
                gap: system.gap.md
              }}>
                  <Modal.CloseButton as={DeleteButton}>Delete</Modal.CloseButton>
                  <Modal.CloseButton>Cancel</Modal.CloseButton>
                </Flex>
              </Modal.Body>
            </Modal.Card>
          </Modal.Overlay>
        </Modal>
        <p>The content below should be hidden from assistive technology while the modal is open.</p>
        <p>
          <a href="#">Link</a>
        </p>

        <button type="button">Button</button>
        <p tabIndex={0}>Focusable div</p>

        <div>
          <label htmlFor="text">Text input</label>
          <input type="text" id="text" />
        </div>

        <div>
          <label htmlFor="radio">Radio</label> <input type="radio" id="radio" />
        </div>

        <div>
          <label htmlFor="check">Checkbox</label>
          <input type="checkbox" />
        </div>

        <div>
          <label htmlFor="textarea">Text area</label>
          <textarea id="textarea"></textarea>
        </div>

        <div>
          <label htmlFor="pet-select">Choose a pet:</label>
          <select name="pets" id="pet-select">
            <option value="">Please choose an option</option>
            <option value="dog">Dog</option>
            <option value="cat">Cat</option>
            <option value="hamster">Hamster</option>
            <option value="parrot">Parrot</option>
            <option value="spider">Spider</option>
            <option value="goldfish">Goldfish</option>
          </select>
        </div>

        <div>
          <iframe title="iframe test" src="/" width="300" height="300"></iframe>
        </div>
      </>;
  }
}`,...i.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: WithRadioButtonsExample
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: StackedModalsExample
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: ModalWithPopupExample
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: ModalWithPopupRTLExample
}`,...m.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: NoTargetRTLExample
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: WithTooltipsExample
}`,...x.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: IframeTestExample
}`,...M.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disable: false,
      viewports: [320, 1200]
    }
  },
  render: () => <TestModal />
}`,...C.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disable: false,
      viewports: [320, 1200]
    }
  },
  render: () => <TestModal darkMode />
}`,...j.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disable: false
    }
  },
  render: () => <ModalRTLTest />
}`,...y.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disable: false
    }
  },
  render: () => <ModalRTLTest darkMode />
}`,...B.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disable: false
    }
  },
  render: () => <CustomThemeModalTest />
}`,...g.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disable: false
    }
  },
  render: () => <CustomThemeModalTest darkMode />
}`,...v.parameters?.docs?.source}}};const so=["AccessibilityTest","WithRadioButtons","StackedModals","ModalWithPopup","ModalWithPopupRTL","NoTargetRTL","WithTooltips","IframeTest","ModalSmallWidth","ModalSmallWidthInDarkMode","ModalRTL","ModalRTLInDarkMode","CustomThemeModal","CustomThemeModalInDarkMode"];export{i as AccessibilityTest,g as CustomThemeModal,v as CustomThemeModalInDarkMode,M as IframeTest,y as ModalRTL,B as ModalRTLInDarkMode,C as ModalSmallWidth,j as ModalSmallWidthInDarkMode,u as ModalWithPopup,m as ModalWithPopupRTL,h as NoTargetRTL,c as StackedModals,p as WithRadioButtons,x as WithTooltips,so as __namedExportsOrder,ro as default};
