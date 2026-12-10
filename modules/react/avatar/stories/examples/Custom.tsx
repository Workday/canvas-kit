import {BaseAvatar} from '@workday/canvas-kit-react/avatar';
import {focusRing} from '@workday/canvas-kit-react/common';
import {Tooltip} from '@workday/canvas-kit-react/tooltip';
import {createStyles, px2rem} from '@workday/canvas-kit-styling';
import {base} from '@workday/canvas-tokens-web';

const customStyles = createStyles({
  cursor: 'pointer',
  backgroundColor: base.magenta300,
  color: base.magenta700,
  borderRadius: '50%',
  border: 'none',
  padding: '0',
  margin: '0',
  display: 'flex',
  alignItems: 'center',
  span: {
    cursor: 'pointer',
  },
  '&:focus-visible, &.focus': {
    ...focusRing({separation: 2}),
  },
});

export const Custom = () => {
  return (
    <Tooltip title="View Profile John Doe">
      <BaseAvatar
        size={px2rem(56)}
        cs={customStyles}
        as="button"
        onClick={() => console.log('clicked')}
      >
        <BaseAvatar.Name name="John Doe" />
      </BaseAvatar>
    </Tooltip>
  );
};
