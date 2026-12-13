import { For, type JSX } from 'solid-js';

import {
  Container,
  Footer,
  Nav,
  SectionLabel,
} from '../components/landing/Layout';
import { INQUIRY_URL, external } from '../components/landing/links';

const DEVELOPER_EMAIL = 'kiryongteam@gmail.com';

const APP_INFO = [
  { label: '앱 이름', value: '기룡아 밥먹자' },
  { label: '개발자', value: '기룡아 밥먹자 팀' },
];

const IN_APP_STEPS = [
  '기룡아 밥먹자 앱에 로그인해요.',
  '하단 탭에서 마이페이지로 이동해요.',
  '회원탈퇴를 누르고 탈퇴 사유를 선택해요.',
  '확인을 누르면 계정이 즉시 삭제돼요.',
];

const DELETED_DATA = [
  '소셜 로그인 식별 정보, 닉네임 등 회원 정보',
  '작성한 모든 리뷰',
  '좋아요한 리뷰 목록',
];

const RETAINED_DATA = [
  {
    title: '서비스 이용 기록',
    body: '서비스 운영과 분쟁 대응 목적이 끝날 때까지 보관한 뒤 지체 없이 파기해요.',
  },
  {
    title: '관련 법령에서 보관을 요구하는 정보',
    body: '해당 법령이 정한 기간 동안만 보관한 뒤 파기해요.',
  },
];

export default function DeleteAccount() {
  return (
    <div class='font-pretendard text-ink min-h-screen bg-white'>
      <Nav home='/intro' />
      <main>
        <section class='bg-primary-500 px-5 py-14 md:px-10 md:py-20'>
          <Container class='flex flex-col items-start gap-5'>
            <span class='text-primary-800 rounded-full bg-white px-4 py-2 text-[15px] font-semibold leading-5'>
              계정 관리
            </span>
            <h1 class='text-[44px] font-extrabold leading-[1.2] md:text-[64px] md:leading-[76px]'>
              <span class='text-primary-200 block'>기룡아 밥먹자</span>
              <span class='block text-white'>계정 삭제 안내</span>
            </h1>
            <p class='text-primary-800 break-keep text-lg font-medium leading-[1.48] md:text-[21px] md:leading-8'>
              앱에서 바로 탈퇴하거나, 앱 없이도 삭제를 요청할 수 있어요.
            </p>
            <dl class='border-primary-700/45 bg-primary-50 mt-2 flex flex-col gap-2 rounded-[20px] border px-5 py-4 text-[15px] leading-[22px] sm:flex-row sm:gap-8'>
              <For each={APP_INFO}>
                {item => (
                  <div class='flex gap-3'>
                    <dt class='text-primary-800'>{item.label}</dt>
                    <dd class='text-primary-900 font-semibold'>{item.value}</dd>
                  </div>
                )}
              </For>
              <div class='flex gap-3'>
                <dt class='text-primary-800'>문의</dt>
                <dd>
                  <a
                    href={`mailto:${DEVELOPER_EMAIL}`}
                    class='text-primary-900 font-semibold underline underline-offset-2'
                  >
                    {DEVELOPER_EMAIL}
                  </a>
                </dd>
              </div>
            </dl>
          </Container>
        </section>

        <section class='bg-[linear-gradient(134.59deg,var(--color-primary-50)_0%,var(--color-primary-100)_83.333%)] px-5 py-14 md:px-10 md:py-[78px]'>
          <Container class='flex flex-col gap-[18px]'>
            <div class='grid gap-[18px] lg:grid-cols-2'>
              <Card number='01' title='앱에서 직접 삭제하기'>
                <ol class='flex flex-col gap-2.5'>
                  <For each={IN_APP_STEPS}>
                    {(step, i) => (
                      <li class='bg-primary-50 flex items-center gap-3 rounded-[14px] px-3.5 py-3'>
                        <span
                          class={`flex size-7 shrink-0 items-center justify-center rounded-[9px] text-[15px] font-bold ${
                            i() === IN_APP_STEPS.length - 1
                              ? 'bg-primary-500 text-white'
                              : 'text-ink bg-white'
                          }`}
                        >
                          {i() + 1}
                        </span>
                        <span class='break-keep text-[17px] leading-[25px]'>
                          {step}
                        </span>
                      </li>
                    )}
                  </For>
                </ol>
              </Card>

              <Card number='02' title='앱 없이 삭제 요청하기'>
                <p class='text-ink-sub break-keep text-[17px] leading-[27px]'>
                  앱을 사용할 수 없다면 가입한 소셜 계정(카카오, 구글, 애플)과
                  함께 아래 채널로 삭제를 요청해 주세요.
                </p>
                <div class='bg-primary-50 flex flex-col items-start gap-2 rounded-[14px] px-3.5 py-3'>
                  <span class='text-primary-800 text-[15px] font-semibold leading-5'>
                    처리 기간
                  </span>
                  <span class='text-[26px] font-bold leading-8'>
                    확인 후 7일 이내
                  </span>
                </div>
                <div class='grid gap-2 sm:flex sm:flex-wrap'>
                  <a
                    href={INQUIRY_URL}
                    {...external}
                    class='bg-primary-900 whitespace-pre rounded-full px-[22px] py-3 text-center text-[15px] font-semibold leading-5 text-white transition-opacity hover:opacity-85'
                  >
                    {'카카오톡 채널 문의  ↗'}
                  </a>
                  <a
                    href={`mailto:${DEVELOPER_EMAIL}`}
                    class='border-primary-700/45 bg-primary-50 text-primary-900 rounded-full border px-[17px] py-3 text-center text-[15px] font-semibold leading-5 transition-colors hover:bg-white'
                  >
                    {DEVELOPER_EMAIL}
                  </a>
                </div>
              </Card>
            </div>

            <div class='grid gap-[18px] lg:grid-cols-2'>
              <Card number='03' title='탈퇴 즉시 삭제되는 데이터'>
                <ul class='flex flex-col gap-2.5'>
                  <For each={DELETED_DATA}>
                    {item => (
                      <li class='bg-primary-50 flex items-start gap-2.5 rounded-[14px] px-3.5 py-3 text-[17px] leading-[25px]'>
                        <span class='text-primary-500 font-bold' aria-hidden>
                          ✕
                        </span>
                        <span class='break-keep'>{item}</span>
                      </li>
                    )}
                  </For>
                </ul>
                <Note>삭제된 데이터는 복구할 수 없어요.</Note>
              </Card>

              <Card number='04' title='보관되는 데이터와 보관 기간'>
                <ul class='flex flex-col gap-2.5'>
                  <For each={RETAINED_DATA}>
                    {item => (
                      <li class='bg-primary-50 flex flex-col gap-1 rounded-[14px] px-3.5 py-3'>
                        <span class='text-[17px] font-bold leading-[25px]'>
                          {item.title}
                        </span>
                        <span class='text-ink-sub break-keep text-[15px] leading-[23px]'>
                          {item.body}
                        </span>
                      </li>
                    )}
                  </For>
                </ul>
                <Note>
                  그 밖의 개인정보는 탈퇴 즉시 파기하며 따로 보관하지 않아요.
                </Note>
              </Card>
            </div>
          </Container>
        </section>

        <section class='px-5 py-12 md:px-10 md:py-[76px]'>
          <Container class='bg-ink flex flex-col items-start gap-6 rounded-[32px] px-6 py-10 md:flex-row md:items-center md:justify-between md:px-[54px] md:py-12'>
            <div class='flex flex-col items-start gap-4'>
              <SectionLabel class='bg-primary-100 text-primary-900'>
                도움이 필요하신가요?
              </SectionLabel>
              <h2 class='break-keep text-[28px] font-bold leading-[1.3] text-white md:text-[36px] md:leading-[46px]'>
                탈퇴 전에 궁금한 점이 있다면
                <br class='hidden md:block' />
                언제든 물어봐 주세요.
              </h2>
            </div>
            <a
              href={INQUIRY_URL}
              {...external}
              class='text-ink shrink-0 whitespace-pre rounded-full bg-white px-[22px] py-3 text-[15px] font-bold leading-5 transition-opacity hover:opacity-85'
            >
              {'문의하기  ↗'}
            </a>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function Card(props: { number: string; title: string; children: JSX.Element }) {
  return (
    <article class='border-primary-100 flex flex-col gap-[15px] rounded-3xl border bg-white p-6'>
      <span class='font-gothic-condensed text-[21px] leading-6 tracking-[0.63px]'>
        {props.number}
      </span>
      <h2 class='break-keep text-[24px] font-bold leading-8 md:text-[26px]'>
        {props.title}
      </h2>
      {props.children}
    </article>
  );
}

function Note(props: { children: JSX.Element }) {
  return (
    <p class='text-primary-800 break-keep text-[15px] font-medium leading-[22px]'>
      {props.children}
    </p>
  );
}
