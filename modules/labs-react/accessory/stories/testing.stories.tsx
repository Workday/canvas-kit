import {
  AccessoryCalendar,
  AccessoryFavicon,
  AccessoryFile,
  AccessoryFileType,
  AccessoryIcon,
  AccessoryIconVariant,
  AccessoryMedia,
  AccessorySize,
} from '@workday/canvas-kit-labs-react/accessory';
import {
  ComponentStatesTable,
  StaticStates,
  permutateProps,
} from '@workday/canvas-kit-react/testing';
import {checkIcon} from '@workday/canvas-system-icons-web';

import {TestCellContainer} from '../../../../utils/storybook';

export default {
  title: 'Testing/Labs/Accessory',
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

const sizes: AccessorySize[] = ['extraSmall', 'small', 'medium', 'large', 'extraLarge'];
const variants: AccessoryIconVariant[] = [
  'grey',
  'green',
  'blue',
  'purple',
  'amber',
  'magenta',
  'red',
  'orange',
  'outline',
];
const fileTypes: AccessoryFileType[] = [
  'pdf',
  'spreadsheet',
  'document',
  'presentation',
  'video',
  'file',
  'txt',
];

const modeColumn = [
  {label: 'Light Mode', value: false},
  {label: 'Dark Mode', value: true},
];

const photo =
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 160 80">
      <rect width="160" height="80" fill="#1c2833"/>
      <circle cx="40" cy="40" r="22" fill="#243140"/>
      <circle cx="80" cy="28" r="18" fill="#0e1620"/>
      <circle cx="118" cy="48" r="24" fill="#2c3a48"/>
    </svg>`
  );

const AccessoryIconTest = ({darkMode}: {darkMode?: boolean}) => (
  <StaticStates>
    <ComponentStatesTable
      rowProps={permutateProps({
        variant: variants.map(variant => ({value: variant, label: variant})),
      })}
      columnProps={permutateProps({
        size: sizes.map(size => ({value: size, label: size})),
      })}
    >
      {props => (
        <TestCellContainer darkMode={darkMode} centerize>
          <AccessoryIcon icon={checkIcon} size={props.size} variant={props.variant} />
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

export const AccessoryIconStates = () => <AccessoryIconTest />;

export const AccessoryIconStatesInDarkMode = () => <AccessoryIconTest darkMode />;

export const AccessoryMediaStates = () => (
  <StaticStates>
    <ComponentStatesTable
      rowProps={permutateProps({
        size: sizes.map(size => ({value: size, label: size})),
      })}
      columnProps={permutateProps({
        darkMode: modeColumn,
        className: [{label: 'Default', value: ''}],
      })}
    >
      {({darkMode, ...props}) => (
        <TestCellContainer darkMode={darkMode} centerize>
          <AccessoryMedia size={props.size} src={photo} />
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

export const AccessoryFaviconStates = () => (
  <StaticStates>
    <ComponentStatesTable
      rowProps={permutateProps({
        size: sizes.map(size => ({value: size, label: size})),
      })}
      columnProps={permutateProps({
        darkMode: modeColumn,
        className: [{label: 'Workday', value: ''}],
      })}
    >
      {({darkMode, ...props}) => (
        <TestCellContainer darkMode={darkMode} centerize>
          <AccessoryFavicon size={props.size} url="workday.com" />
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

const AccessoryFileTest = ({darkMode}: {darkMode?: boolean}) => (
  <StaticStates>
    <ComponentStatesTable
      rowProps={permutateProps({
        type: fileTypes.map(type => ({value: type, label: type})),
      })}
      columnProps={permutateProps({
        size: sizes.map(size => ({value: size, label: size})),
      })}
    >
      {props => (
        <TestCellContainer darkMode={darkMode} centerize>
          <AccessoryFile size={props.size} type={props.type} />
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

export const AccessoryFileStates = () => <AccessoryFileTest />;

export const AccessoryFileStatesInDarkMode = () => <AccessoryFileTest darkMode />;

export const AccessoryCalendarStates = () => (
  <StaticStates>
    <ComponentStatesTable
      rowProps={permutateProps({
        size: sizes.map(size => ({value: size, label: size})),
      })}
      columnProps={permutateProps({
        darkMode: modeColumn,
        className: [{label: 'Apr 30', value: ''}],
      })}
    >
      {({darkMode, ...props}) => (
        <TestCellContainer darkMode={darkMode} centerize>
          <AccessoryCalendar date={30} month="Apr" size={props.size} />
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);
