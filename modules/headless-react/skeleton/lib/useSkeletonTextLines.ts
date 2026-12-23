/**
 * Returns the props of each line of `Skeleton.Text`.
 */
export const useSkeletonTextLines = (lineCount = 2) => {
  return new Array(lineCount).fill(null).map(() => ({'data-part': 'skeleton-text-lines'}));
};
