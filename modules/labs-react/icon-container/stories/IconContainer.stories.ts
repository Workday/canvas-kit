import {Meta, StoryObj} from '@storybook/react';

import {IconContainer} from '@workday/canvas-kit-labs-react/icon-container';

import mdxDoc from './IconContainer.mdx';
import {Basic as BasicExample} from './examples/Basic';
import {Dark as DarkExample} from './examples/Dark';
import {Sizes as SizesExample} from './examples/Sizes';
import {Variants as VariantsExample} from './examples/Variants';

export default {
  title: 'Labs/Icon Container',
  component: IconContainer,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: mdxDoc,
    },
  },
} as Meta<typeof IconContainer>;

type Story = StoryObj<typeof IconContainer>;

export const Basic: Story = {
  render: BasicExample,
};

export const Sizes: Story = {
  render: SizesExample,
};

export const Variants: Story = {
  render: VariantsExample,
};

export const Dark: Story = {
  render: DarkExample,
};
