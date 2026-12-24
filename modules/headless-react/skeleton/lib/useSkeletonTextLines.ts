// Public styling API. Renaming a value is a breaking change.
const parts = {
  line: 'skeleton-text-lines',
} as const;

/**
 * Returns the props of each line of `Skeleton.Text`. A negative `lineCount` returns no lines and a
 * fraction is rounded down.
 */
export const useSkeletonTextLines = (lineCount = 2) => {
  // Unlike `new Array()`, `Array.from` doesn't throw for a negative or fractional length
  return Array.from({length: lineCount}, () => ({'data-part': parts.line}));
};
