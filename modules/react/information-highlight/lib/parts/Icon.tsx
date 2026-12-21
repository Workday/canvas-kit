import {
  InformationHighlightIcon,
  useInformationHighlightModel,
} from '@workday/canvas-kit-headless-react/information-highlight';
import {ExtractProps, createSubcomponent} from '@workday/canvas-kit-react/common';
import {SystemIcon} from '@workday/canvas-kit-react/icon';

export interface IconProps extends Partial<ExtractProps<typeof SystemIcon, never>> {}

export const Icon = createSubcomponent('span')({
  displayName: 'Icon',
  modelHook: useInformationHighlightModel,
})(({size = 'md', ...props}: IconProps, Element, model) => {
  return (
    <InformationHighlightIcon as={SystemIcon.as(Element)} model={model} size={size} {...props} />
  );
});
