import { isNativeApp } from './nativeBridge';

export const isIos = () => {
  if (typeof navigator === 'undefined') return false;
  return /iPhone|iPad|iPod|Macintosh/i.test(navigator.userAgent);
};

export const isAndroid = () => {
  if (typeof navigator === 'undefined') return false;
  return /Android/i.test(navigator.userAgent);
};

export const isAppUserAgent = (userAgent: string) =>
  /ReactNative|Kiryong(Android|IOS)/.test(userAgent);

export const isInApp = () =>
  typeof navigator !== 'undefined' &&
  (isNativeApp() || isAppUserAgent(navigator.userAgent));
