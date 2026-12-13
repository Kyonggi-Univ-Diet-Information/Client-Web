import { globalStyle, style } from '@vanilla-extract/css';

globalStyle("[data-sonner-toaster][data-x-position='center'][data-y-position='bottom']", {
  left: '50% !important',
  right: 'auto !important',
  width: 'auto !important',
});

export const kiryongSnackbar = style({
  // vanilla-extract style() 결과를 sonner의 className으로 전달하면 클래스명이 적용됨
});

globalStyle('.kiryong-snackbar', {
  // sonner 컨테이너 폭이 0이라 fit-content를 쓰면 한 글자씩 줄바꿈돼요. 긴 문구는 화면 폭에서 줄바꿈해요
  left: '50% !important',
  right: 'auto !important',
  transform: 'translateX(-50%) var(--y) !important',
  marginBottom: '80px',
  width: 'max-content !important',
  maxWidth: 'calc(100vw - 32px) !important',
  padding: '8px 24px !important',
  border: 'none !important',
  borderRadius: '8px !important',
  backgroundColor: '#333d4b !important',
  color: '#fff !important',
  fontFamily:
    'var(--font-pretendard), -apple-system, BlinkMacSystemFont, system-ui, sans-serif !important',
  fontSize: '14px !important',
  fontWeight: '400 !important',
  lineHeight: '1.4 !important',
  letterSpacing: '0 !important',
});
