import type { NextRequest } from 'next/server';

import { getCookieOptions, isAppWebView } from './cookie';

const requestWithUA = (userAgent?: string) =>
  ({
    headers: new Headers(userAgent ? { 'user-agent': userAgent } : {}),
  }) as unknown as NextRequest;

const setNodeEnv = (value: string) => {
  Object.defineProperty(process.env, 'NODE_ENV', {
    value,
    configurable: true,
    writable: true,
  });
};

describe('isAppWebView', () => {
  it('앱 UA면 true', () => {
    expect(isAppWebView(requestWithUA('Mozilla/5.0 KiryongIOS'))).toBe(true);
  });

  it('일반 브라우저나 UA가 없으면 false', () => {
    expect(isAppWebView(requestWithUA('Mozilla/5.0 Safari'))).toBe(false);
    expect(isAppWebView(requestWithUA())).toBe(false);
  });
});

describe('getCookieOptions', () => {
  const originalNodeEnv = process.env.NODE_ENV;

  afterEach(() => {
    setNodeEnv(originalNodeEnv as string);
  });

  it('일반 브라우저는 sameSite strict', () => {
    expect(getCookieOptions(requestWithUA('Mozilla/5.0 Safari'))).toEqual(
      expect.objectContaining({ httpOnly: true, sameSite: 'strict' }),
    );
  });

  it('request가 없으면 일반 브라우저로 본다', () => {
    expect(getCookieOptions().sameSite).toBe('strict');
  });

  it('앱 웹뷰는 쿠키가 동작하도록 sameSite lax', () => {
    expect(getCookieOptions(requestWithUA('ReactNative')).sameSite).toBe('lax');
  });

  it('production에서만 secure를 켠다', () => {
    setNodeEnv('production');
    expect(getCookieOptions().secure).toBe(true);

    setNodeEnv('development');
    expect(getCookieOptions().secure).toBe(false);
  });
});
