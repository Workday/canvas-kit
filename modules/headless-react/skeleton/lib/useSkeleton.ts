/**
 * Splits a `Skeleton` into a label, which screen readers announce, and a container for the
 * placeholders, which they don't. The label is taken from `aria-label`, so the attribute doesn't go
 * on the skeleton's element.
 */
export const useSkeleton = ({'aria-label': label = 'Loading'}: {'aria-label'?: string}) => {
  return {
    labelProps: {children: label},
    contentProps: {'aria-hidden': true},
  };
};
