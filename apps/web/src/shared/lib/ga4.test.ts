import { GA4_CONFIG, shouldTrackGA4, trackEvent, trackPageView } from './ga4';

describe('ga4', () => {
  const gtag = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    window.gtag = gtag;
  });

  afterEach(() => {
    delete (window as Partial<Window>).gtag;
  });

  it('브라우저이고 측정 ID가 있으면 추적한다', () => {
    expect(shouldTrackGA4()).toBe(true);
  });

  describe('trackEvent', () => {
    it('일반 이벤트는 파라미터 그대로 전송한다', () => {
      trackEvent('campus_tab_click', {
        tab_id: 'kyongsul',
        tab_label: '경슐랭',
      });

      expect(gtag).toHaveBeenCalledWith('event', 'campus_tab_click', {
        tab_id: 'kyongsul',
        tab_label: '경슐랭',
      });
    });

    it('전환 이벤트(review_submit_success)에는 send_to를 붙인다', () => {
      trackEvent('review_submit_success', {
        menu_id: '1',
        rating: 5,
        content_length: 80,
        language: 'ko',
      } as never);

      expect(gtag).toHaveBeenCalledWith(
        'event',
        'review_submit_success',
        expect.objectContaining({ send_to: GA4_CONFIG.MEASUREMENT_ID }),
      );
    });

    it('gtag가 로드되지 않았으면 아무것도 하지 않는다', () => {
      delete (window as Partial<Window>).gtag;

      expect(() => trackEvent('logout' as never)).not.toThrow();
    });
  });

  describe('trackPageView', () => {
    it('config 명령으로 page_path를 전송한다', () => {
      trackPageView('/review');

      expect(gtag).toHaveBeenCalledWith('config', GA4_CONFIG.MEASUREMENT_ID, {
        page_path: '/review',
      });
    });

    it('gtag가 없으면 아무것도 하지 않는다', () => {
      delete (window as Partial<Window>).gtag;

      expect(() => trackPageView('/review')).not.toThrow();
    });
  });
});
