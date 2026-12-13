import { getLoginState, setLoginState } from './oauthState';

describe('oauthState', () => {
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('setLoginState로 만든 값을 getLoginState로 복원한다', () => {
    const state = setLoginState('google', '/review/ks/1');

    expect(getLoginState(state)).toEqual({
      provider: 'google',
      returnUrl: '/review/ks/1',
    });
  });

  it('returnUrl이 없으면 provider만 담는다', () => {
    expect(getLoginState(setLoginState('kakao'))).toEqual({
      provider: 'kakao',
    });
  });

  it('URL에 넣을 수 있도록 인코딩된 문자열을 만든다', () => {
    expect(setLoginState('apple', '/a?b=1')).not.toMatch(/[{}"?/]/);
  });

  it('값이 없거나 깨져 있으면 null을 반환한다', () => {
    expect(getLoginState(null)).toBeNull();
    expect(getLoginState('')).toBeNull();
    expect(getLoginState('not-json')).toBeNull();
  });

  it('loginInfo가 없는 JSON이면 null을 반환한다', () => {
    expect(getLoginState(encodeURIComponent('{}'))).toBeNull();
  });
});
