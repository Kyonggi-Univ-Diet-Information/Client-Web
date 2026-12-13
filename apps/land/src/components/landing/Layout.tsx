import { For, type JSX } from 'solid-js';

import {
  APP_STORE_URL,
  DELETE_ACCOUNT_URL,
  INQUIRY_URL,
  NAV_ITEMS,
  PATCHNOTE_URL,
  PLAY_STORE_URL,
  POLICY_URL,
  WEB_URL,
  external,
} from './links';

export function Container(props: { class?: string; children: JSX.Element }) {
  return (
    <div class={`mx-auto w-full max-w-[1248px] ${props.class ?? ''}`}>
      {props.children}
    </div>
  );
}

export function SectionLabel(props: { class: string; children: JSX.Element }) {
  return (
    <span
      class={`inline-flex rounded-[60px] px-3 py-1.5 text-[15px] font-semibold leading-[18px] ${props.class}`}
    >
      {props.children}
    </span>
  );
}

export function Wordmark(props: { size: 'nav' | 'footer' }) {
  const nav = () => props.size === 'nav';
  return (
    <div class={`flex items-center ${nav() ? 'gap-[11px]' : 'gap-2.5'}`}>
      <span
        class={`bg-primary-500 flex ${
          nav()
            ? 'size-[38px] shrink-0 items-center justify-center rounded-[10px]'
            : 'size-[35px] shrink-0 items-center justify-center rounded-lg'
        }`}
      >
        <img
          src='/landing/bowl-symbol.png'
          alt=''
          class={nav() ? 'h-[20.967px] w-6' : 'h-5 w-[23px]'}
        />
      </span>
      <span
        class={`whitespace-nowrap font-bold leading-[26px] ${
          nav()
            ? 'font-gyeonggiTitleBold text-primary-900 text-lg md:text-[21px]'
            : 'text-ink text-[19px]'
        }`}
      >
        기룡아 밥먹자
      </span>
    </div>
  );
}

export function Nav(props: { home?: string }) {
  const home = () => props.home ?? '';
  return (
    <header class='sticky top-0 z-50 bg-white px-5 md:px-10'>
      <Container class='flex h-16 items-center justify-between md:h-[78px]'>
        <a href={`${home()}#top`} aria-label='기룡아 밥먹자 홈'>
          <Wordmark size='nav' />
        </a>
        <nav class='text-primary-800 hidden gap-[38px] text-[15px] font-medium leading-[22px] md:flex'>
          <For each={NAV_ITEMS}>
            {item => (
              <a
                href={`${home()}${item.href}`}
                class='hover:text-primary-500 transition-colors'
              >
                {item.label}
              </a>
            )}
          </For>
        </nav>
        <a
          href={WEB_URL}
          {...external}
          class='bg-ink whitespace-pre rounded-full px-[19px] py-[11px] text-[15px] font-bold leading-5 text-white transition-opacity hover:opacity-85'
        >
          {'웹 바로가기  ↗'}
        </a>
      </Container>
    </header>
  );
}

const FOOTER_LINKS: {
  title: string;
  links: { label: string; href: string; internal?: boolean }[];
}[] = [
  {
    title: '서비스',
    links: [
      { label: '공지사항', href: PATCHNOTE_URL },
      { label: '웹으로 사용하기', href: WEB_URL },
    ],
  },
  {
    title: '앱 다운로드',
    links: [
      { label: 'App Store', href: APP_STORE_URL },
      { label: 'Google Play', href: PLAY_STORE_URL },
    ],
  },
  {
    title: '고객지원',
    links: [
      { label: '카카오톡 문의', href: INQUIRY_URL },
      { label: '기능 제안', href: INQUIRY_URL },
    ],
  },
  {
    title: '법적 고지',
    links: [
      { label: '이용약관', href: POLICY_URL.TERMS_OF_SERVICE },
      { label: '개인정보처리방침', href: POLICY_URL.PRIVACY_POLICY },
      { label: '계정 삭제 안내', href: DELETE_ACCOUNT_URL, internal: true },
    ],
  },
];

export function Footer() {
  return (
    <footer class='border-primary-100 border-t px-5 md:px-10'>
      <Container class='flex flex-col gap-10 pb-10 pt-12 md:pt-16'>
        <div class='flex flex-col gap-10 lg:flex-row lg:justify-between'>
          <div class='flex flex-col items-start gap-3'>
            <Wordmark size='footer' />
            <p class='text-ink-sub text-[15px] font-medium leading-[21px]'>
              경기대학교 학생을 위한 학식 가이드
            </p>
          </div>
          <nav
            aria-label='푸터 메뉴'
            class='grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 md:gap-x-16'
          >
            <For each={FOOTER_LINKS}>
              {group => (
                <div class='flex flex-col gap-3'>
                  <h2 class='text-ink text-sm font-bold leading-5'>
                    {group.title}
                  </h2>
                  <ul class='text-primary-800 flex flex-col gap-2.5 text-sm font-medium leading-5'>
                    <For each={group.links}>
                      {link => (
                        <li>
                          <a
                            href={link.href}
                            {...(link.internal ? {} : external)}
                            class='hover:text-primary-500 whitespace-nowrap transition-colors'
                          >
                            {link.label}
                          </a>
                        </li>
                      )}
                    </For>
                  </ul>
                </div>
              )}
            </For>
          </nav>
        </div>
        <p class='border-primary-50 text-grey-400 border-t pt-6 text-xs font-medium leading-4'>
          © 2026 Let's eat Kiryong! All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
