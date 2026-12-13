import { For, type JSX } from 'solid-js';

import HeroCollage from '../components/landing/HeroCollage';
import {
  Container,
  Footer,
  Nav,
  SectionLabel,
} from '../components/landing/Layout';
import {
  APP_STORE_URL,
  PLAY_STORE_URL,
  WEB_URL,
  external,
} from '../components/landing/links';

export default function Intro() {
  return (
    <div class='font-pretendard text-ink min-h-screen bg-white'>
      <Nav />
      <main>
        <Hero />
        <About />
        <Features />
        <AppPreview />
      </main>
      <Footer />
    </div>
  );
}

function StoreButton(props: { href: string; label: string }) {
  return (
    <a
      href={props.href}
      {...external}
      class='border-primary-700/45 bg-primary-50 flex items-center justify-center gap-2 whitespace-nowrap rounded-full border px-[17px] py-3 text-[15px] leading-5 transition-colors hover:bg-white'
    >
      <span class='text-primary-900 font-semibold'>{props.label}</span>
      <span class='text-ink font-bold' aria-hidden='true'>
        ↗
      </span>
    </a>
  );
}

function Hero() {
  return (
    <section
      id='top'
      class='bg-primary-500 overflow-hidden px-5 pb-10 pt-14 md:px-10 lg:pb-0 lg:pt-0'
    >
      <Container class='flex flex-col items-center gap-6 lg:h-[670px] lg:flex-row'>
        <div class='flex w-full flex-col items-start gap-[23px] lg:w-[544px] lg:shrink-0'>
          <span class='text-primary-800 rounded-full bg-white px-4 py-2 text-[15px] font-semibold leading-5'>
            경기대 학식 가이드
          </span>
          <h1 class='whitespace-nowrap text-[56px] font-extrabold leading-[1.2] md:text-[80px] md:leading-[96px]'>
            <span class='text-primary-200 block'>경기대</span>
            <span class='text-primary-200 block'>학식 가이드</span>
            <span class='block text-white'>기밥</span>
          </h1>
          <p class='text-primary-800 break-keep text-lg font-medium leading-[1.48] md:text-[23px] md:leading-[34px]'>
            오늘 기숙사 식단부터 교내식당 메뉴,
            <br />
            학우들의 솔직한 리뷰까지 한 곳에서
          </p>
          <div class='grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center'>
            <a
              href={WEB_URL}
              {...external}
              class='bg-primary-900 col-span-2 whitespace-pre rounded-full px-[22px] py-3 text-center text-[15px] font-semibold leading-5 text-white transition-opacity hover:opacity-85'
            >
              {'웹 바로가기  ↗'}
            </a>
            <StoreButton href={PLAY_STORE_URL} label='Google Play' />
            <StoreButton href={APP_STORE_URL} label='App Store' />
          </div>
        </div>
        <div class='flex w-full justify-center lg:min-w-0 lg:flex-1'>
          <HeroCollage />
        </div>
      </Container>
    </section>
  );
}

function About() {
  return (
    <section
      id='about'
      class='scroll-mt-16 px-5 py-16 md:scroll-mt-[78px] md:px-10 md:py-[86px]'
    >
      <Container class='flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-16'>
        <div class='flex flex-col items-start gap-[15px] lg:w-[570px] lg:shrink-0'>
          <SectionLabel class='bg-primary-100 text-primary-800'>
            어떤 서비스인가요?
          </SectionLabel>
          <h2 class='md:leading-16 break-keep text-[34px] font-bold leading-[1.28] tracking-[-0.5px] md:text-[50px]'>
            오늘 뭐 먹지?
            <br />
            수업 끝나기 전에 정해요!
          </h2>
        </div>
        <div class='flex flex-col gap-4 break-keep lg:pt-[46px]'>
          <p class='text-xl font-bold leading-[1.33] md:text-2xl md:leading-8'>
            경기대학교 학생을 위한 학식 가이드 기룡아 밥먹자!
          </p>
          <p class='text-ink-sub text-[17px] leading-[1.58] md:text-[19px] md:leading-[30px]'>
            기숙사 식단을 확인하고, 교내식당 메뉴를 비교하고,
            <br class='hidden md:block' /> 학우들의 리뷰를 읽어보세요.
            <br class='hidden md:block' /> 점심시간에 헤매지 않고 먹고 싶은
            메뉴를 고를 수 있어요.
          </p>
        </div>
      </Container>
    </section>
  );
}

const WEEK = [
  ['월', 14],
  ['화', 15],
  ['수', 16],
  ['목', 17],
  ['금', 18],
  ['토', 19],
  ['일', 20],
] as const;

const MENU_PHOTOS = [
  { src: '/landing/menu-mala.jpg', alt: '마라소고기덮밥' },
  { src: '/landing/menu-pho.jpg', alt: '닭반마리 쌀국수' },
  { src: '/landing/menu-burger.jpg', alt: '치즈매니아버거' },
];

const REVIEW_KEYWORDS = ['간이 잘 맞아요', '매콤해요', '가성비 괜찮아요'];

const FEATURES: {
  title: string;
  description: [string, string];
  preview: () => JSX.Element;
}[] = [
  {
    title: '오늘의 기숙사 식단',
    description: ['날짜별 조식, 중식, 석식과', '배식 시간을 한눈에 확인해요.'],
    preview: () => (
      <div class='grid w-full max-w-[322px] grid-cols-7 gap-[7px]'>
        <For each={WEEK}>
          {([day, date]) => (
            <div
              class={`flex flex-col items-center gap-[5px] rounded-[10px] py-2 ${
                date === 15 ? 'bg-primary-500' : 'bg-white'
              }`}
            >
              <span class='text-[13px] font-medium leading-4'>{day}</span>
              <span class='text-[17px] font-bold leading-[21px]'>{date}</span>
            </div>
          )}
        </For>
      </div>
    ),
  },
  {
    title: '교내식당 메뉴 탐색',
    description: [
      '식당별, 종류별로 메뉴를 둘러보고',
      '먹고 싶은 메뉴는 이름으로 검색해요.',
    ],
    preview: () => (
      <div class='grid w-full max-w-[328px] grid-cols-3 gap-2'>
        <For each={MENU_PHOTOS}>
          {photo => (
            <img
              src={photo.src}
              alt={photo.alt}
              loading='lazy'
              class='aspect-[104/86] w-full rounded-[10px] object-cover'
            />
          )}
        </For>
      </div>
    ),
  },
  {
    title: '학우들이 남긴 리뷰',
    description: [
      '별점과 맛, 양, 가성비 키워드를 보고',
      '내 입맛에 맞는 한 끼를 골라요.',
    ],
    preview: () => (
      <div class='flex flex-col items-start gap-[9px] rounded-xl bg-white px-3 py-2.5'>
        <div class='flex items-center gap-[11px] text-[17px] font-bold leading-[22px]'>
          <span class='whitespace-pre'>{'★  5.0'}</span>
          <span>연어장덮밥</span>
        </div>
        <div class='flex flex-wrap gap-1.5'>
          <For each={REVIEW_KEYWORDS}>
            {keyword => (
              <span class='bg-primary-50 whitespace-nowrap rounded-[20px] px-[7px] py-[5px] text-xs font-medium leading-[17px]'>
                {keyword}
              </span>
            )}
          </For>
        </div>
      </div>
    ),
  },
];

function Features() {
  return (
    <section
      id='features'
      class='scroll-mt-16 bg-[linear-gradient(134.59deg,var(--color-primary-50)_0%,var(--color-primary-100)_83.333%)] px-5 py-16 md:scroll-mt-[78px] md:px-10 md:py-[78px]'
    >
      <Container class='flex flex-col gap-[34px]'>
        <div class='flex flex-col items-start gap-3'>
          <SectionLabel class='text-ink bg-white'>기능 소개</SectionLabel>
          <h2 class='break-keep text-[34px] font-bold leading-[1.2] tracking-[-0.5px] md:text-[50px] md:leading-[60px]'>
            학식 고르는 세 가지 방법
          </h2>
        </div>
        <ol class='grid gap-[18px] lg:grid-cols-3'>
          <For each={FEATURES}>
            {(feature, i) => (
              <li class='border-primary-100 flex flex-col gap-[15px] rounded-3xl border bg-white p-6 lg:min-h-[334px]'>
                <span class='font-gothic-condensed text-[21px] leading-6 tracking-[0.63px]'>
                  {String(i() + 1).padStart(2, '0')}
                </span>
                <div class='bg-primary-50 flex min-h-[114px] flex-col justify-center rounded-[14px] px-3.5 py-3'>
                  {feature.preview()}
                </div>
                <div class='flex flex-col gap-1.5'>
                  <h3 class='text-[26px] font-bold leading-8'>
                    {feature.title}
                  </h3>
                  <p class='break-keep text-[17px] leading-[25px]'>
                    {feature.description[0]}
                    <br />
                    {feature.description[1]}
                  </p>
                </div>
              </li>
            )}
          </For>
        </ol>
      </Container>
    </section>
  );
}

const PREVIEW_SCREENS = [
  { src: '/landing/preview-menu.png', label: '메뉴 상세' },
  { src: '/landing/preview-review.png', label: '학우 리뷰' },
];

function AppPreview() {
  return (
    <section
      id='preview'
      class='scroll-mt-16 px-5 py-12 md:scroll-mt-[78px] md:px-10 md:py-[76px]'
    >
      <Container class='bg-ink relative flex flex-col gap-10 overflow-hidden rounded-[32px] px-6 py-10 lg:h-[576px] lg:flex-row lg:items-center lg:gap-[25px] lg:px-[54px]'>
        <div class='flex flex-col items-start gap-[19px] lg:w-[456px] lg:shrink-0'>
          <span class='bg-primary-100 text-primary-900 rounded-[60px] px-[13px] py-[5px] text-[15px] font-semibold leading-5'>
            인앱 미리보기
          </span>
          <h2 class='md:leading-16 text-[34px] font-bold leading-[1.28] text-white md:text-[50px]'>
            메뉴를 보고,
            <br />
            리뷰로 결정해요.
          </h2>
          <p class='text-primary-100 break-keep text-[17px] leading-[1.53] md:text-[19px] md:leading-[29px]'>
            음식 사진과 가격을 먼저 보고,
            <br />
            학우들이 남긴 리뷰로 맛과 양을 가늠해 보세요.
          </p>
        </div>
        <div class='flex justify-center gap-4 md:gap-7'>
          <For each={PREVIEW_SCREENS}>
            {screen => (
              <figure class='flex max-w-[210px] flex-1 flex-col items-center gap-3'>
                <div class='border-white/23 bg-device w-full rounded-[26px] border p-1.5 shadow-[0_12px_18px_0_#1a0a0566]'>
                  <img
                    src={screen.src}
                    alt={`기밥 앱 ${screen.label} 화면`}
                    loading='lazy'
                    class='aspect-[196/424] w-full rounded-[20px] object-cover object-top'
                  />
                </div>
                <figcaption class='text-primary-100 text-[15px] font-medium leading-[21px]'>
                  {screen.label}
                </figcaption>
              </figure>
            )}
          </For>
        </div>
        <div
          class='absolute left-[1019.92px] top-[259px] hidden lg:block'
          aria-hidden='true'
        >
          <div class='rotate-11 border-3 bg-primary-500 flex rounded-[22px] border-white px-3.5 py-4'>
            <img
              src='/landing/bowl-symbol.png'
              alt=''
              class='h-[60px] w-[69px]'
            />
          </div>
        </div>
        <span
          class='text-primary-100 absolute left-[1172px] top-[185px] hidden text-[29px] font-bold leading-[34px] lg:block'
          aria-hidden='true'
        >
          ✦
        </span>
      </Container>
    </section>
  );
}
