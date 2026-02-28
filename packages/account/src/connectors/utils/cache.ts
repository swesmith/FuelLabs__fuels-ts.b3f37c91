/* eslint-disable no-param-reassign */

export type CacheFor = {
  [key: string]: {
    timeout: number;
    value: unknown;
  } | null;
};

type CacheForOptions = {
  key: string;
  cache: CacheFor;
  cacheTime: number;
};

export function cacheFor<F extends (...args: unknown[]) => Promise < unknown
