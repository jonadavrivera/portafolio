/// <reference types="vitest" />

import '@testing-library/jest-dom';

declare module 'vitest' {
  export type Assertion<T = unknown> = jest.Matchers<void, T>;
  export type AsymmetricMatchersContaining = jest.AsymmetricMatchers;
}


