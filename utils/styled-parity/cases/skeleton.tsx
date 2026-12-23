import {render} from '@testing-library/react';
import * as React from 'react';

import {Skeleton} from '@workday/canvas-kit-react/skeleton';
import {createStyles} from '@workday/canvas-kit-styling';

import type {ParityCase} from '../fingerprint';

const marginStyles = createStyles({margin: 0});

export const cases: Record<string, ParityCase> = {
  'every part with defaults': () => {
    render(
      <Skeleton>
        <Skeleton.Header />
        <Skeleton.Text />
        <Skeleton.Shape />
      </Skeleton>
    );
  },
  'one line of text': () => {
    render(<Skeleton.Text lineCount={1} />);
  },
  'several lines of text': () => {
    render(<Skeleton.Text lineCount={4} backgroundColor="gray" />);
  },
  'no lines of text': () => {
    render(<Skeleton.Text lineCount={0} />);
  },
  'sized parts': () => {
    render(
      <>
        <Skeleton.Header width={100} height="50%" backgroundColor="gray" />
        <Skeleton.Shape width="50%" height={24} borderRadius="50%" />
      </>
    );
  },
  'consumer props': () => {
    render(
      <Skeleton
        id="skeleton"
        className="my-skeleton"
        style={{margin: 1}}
        // `SkeletonProps` doesn't declare `cs`, though it works
        {...{cs: marginStyles}}
      >
        <Skeleton.Header className="my-header" cs={marginStyles} style={{margin: 2}} />
        <Skeleton.Text className="my-text" cs={marginStyles} />
        <Skeleton.Shape className="my-shape" cs={marginStyles} />
        <span>Child</span>
      </Skeleton>
    );
  },
  'as another element': () => {
    render(
      <Skeleton as="section">
        <Skeleton.Header as="h2" />
        <Skeleton.Text as="article" />
        <Skeleton.Shape as="span" />
      </Skeleton>
    );
  },
};
