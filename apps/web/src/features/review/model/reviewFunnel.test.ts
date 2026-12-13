import {
  createReviewAttemptId,
  getReviewErrorType,
  parseReviewReferrer,
  REVIEW_REFERRER_QUERY_KEY,
  withReviewReferrer,
} from './reviewFunnel';

describe('parseReviewReferrer', () => {
  it('알려진 referrer는 그대로 반환한다', () => {
    expect(parseReviewReferrer('home_recent')).toBe('home_recent');
    expect(parseReviewReferrer('user_recent')).toBe('user_recent');
    expect(parseReviewReferrer('menu_detail_review_list')).toBe(
      'menu_detail_review_list',
    );
  });

  it('알 수 없거나 비어 있으면 menu_detail로 본다', () => {
    expect(parseReviewReferrer('unknown')).toBe('menu_detail');
    expect(parseReviewReferrer(null)).toBe('menu_detail');
    expect(parseReviewReferrer(undefined)).toBe('menu_detail');
  });
});

describe('withReviewReferrer', () => {
  it('기본값 menu_detail이면 href를 그대로 둔다', () => {
    expect(withReviewReferrer('/review/ks/1', 'menu_detail')).toBe(
      '/review/ks/1',
    );
  });

  it('쿼리가 없으면 ?로 referrer를 붙인다', () => {
    expect(withReviewReferrer('/review/ks/1', 'home_recent')).toBe(
      `/review/ks/1?${REVIEW_REFERRER_QUERY_KEY}=home_recent`,
    );
  });

  it('쿼리가 있으면 &로 referrer를 붙인다', () => {
    expect(withReviewReferrer('/review/ks/1?sort=new', 'home_recent')).toBe(
      `/review/ks/1?sort=new&${REVIEW_REFERRER_QUERY_KEY}=home_recent`,
    );
  });
});

describe('createReviewAttemptId', () => {
  const originalCrypto = global.crypto;

  afterEach(() => {
    Object.defineProperty(global, 'crypto', {
      value: originalCrypto,
      configurable: true,
    });
  });

  it('crypto.randomUUID가 있으면 그 값을 쓴다', () => {
    Object.defineProperty(global, 'crypto', {
      value: { randomUUID: () => 'uuid-1234' },
      configurable: true,
    });

    expect(createReviewAttemptId()).toBe('uuid-1234');
  });

  it('randomUUID가 없으면 시간 기반 id를 만든다', () => {
    Object.defineProperty(global, 'crypto', {
      value: {},
      configurable: true,
    });

    expect(createReviewAttemptId()).toMatch(/^\d+-[a-z0-9]+$/);
  });
});

describe('getReviewErrorType', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('오프라인이면 network로 분류한다', () => {
    jest.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);

    expect(getReviewErrorType(new Error('x'))).toBe('network');
  });

  it('TypeError(fetch 실패)는 network로 분류한다', () => {
    expect(getReviewErrorType(new TypeError('Failed to fetch'))).toBe(
      'network',
    );
  });

  it('그 외 에러는 unknown으로 분류한다', () => {
    expect(getReviewErrorType(new Error('server'))).toBe('unknown');
    expect(getReviewErrorType('string error')).toBe('unknown');
  });
});
