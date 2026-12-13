import { isAndroid, isAppUserAgent, isInApp, isIos } from './platform';

describe('platform', () => {
  const setUserAgent = (ua: string) =>
    jest.spyOn(window.navigator, 'userAgent', 'get').mockReturnValue(ua);

  beforeEach(() => {
    jest.spyOn(console, 'log').mockImplementation(() => {});
    delete window.Bridge;
    delete window.Android;
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('isIos', () => {
    it('iPhone, iPad, Mac UA면 true', () => {
      setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)');
      expect(isIos()).toBe(true);
      setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X)');
      expect(isIos()).toBe(true);
    });

    it('Android UA면 false', () => {
      setUserAgent('Mozilla/5.0 (Linux; Android 14)');
      expect(isIos()).toBe(false);
    });
  });

  describe('isAndroid', () => {
    it('Android UA면 true, 아니면 false', () => {
      setUserAgent('Mozilla/5.0 (Linux; Android 14)');
      expect(isAndroid()).toBe(true);
      setUserAgent('Mozilla/5.0 (iPhone)');
      expect(isAndroid()).toBe(false);
    });
  });

  describe('isAppUserAgent', () => {
    it.each([
      'Mozilla/5.0 KiryongAndroid',
      'Mozilla/5.0 KiryongIOS',
      'ReactNative',
    ])('앱 UA(%s)면 true', ua => {
      expect(isAppUserAgent(ua)).toBe(true);
    });

    it('일반 브라우저 UA면 false', () => {
      expect(isAppUserAgent('Mozilla/5.0 Safari')).toBe(false);
    });
  });

  describe('isInApp', () => {
    it('네이티브 브리지가 있으면 true', () => {
      setUserAgent('Mozilla/5.0 Safari');
      window.Bridge = {} as typeof window.Bridge;
      expect(isInApp()).toBe(true);
    });

    it('브리지가 없어도 앱 UA면 true', () => {
      setUserAgent('Mozilla/5.0 KiryongIOS');
      expect(isInApp()).toBe(true);
    });

    it('브리지도 없고 일반 브라우저 UA면 false', () => {
      setUserAgent('Mozilla/5.0 Safari');
      expect(isInApp()).toBe(false);
    });
  });
});
