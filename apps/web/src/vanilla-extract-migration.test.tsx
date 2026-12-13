/**
 * vanilla-extract 마이그레이션 테스트 (Phase 1)
 *
 * 테스트 케이스 C-01 ~ C-56
 *
 * 검증 대상:
 *   - packages/design-system/src/components/* (15개 컴포넌트)
 *   - packages/design-system/src/lib/cn
 *   - apps/web/src/shared/ui/* (SectionErrorFallback, LoginButton, AuthLayout)
 *
 * 검증 방식:
 *   - 클래스명 자체(해시)는 검증하지 않음
 *   - DOM 구조, data-slot 어트리뷰트, props 전달, 이벤트, exports 검증
 */

import {
  cn,
  Button,
  buttonVariants,
  Avatar,
  AvatarImage,
  AvatarFallback,
  Snackbar,
  snackbar,
  AnimatedCard,
  BottomSheet,
  Card,
  Dialog,
  ChipNavigation,
  Modal,
  Section,
  SegmentedControl,
  Skeleton,
  Tab,
  Title,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@kiryong/design-system';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';

import { AuthPageWrapper, AuthCard } from '@/shared/ui/AuthLayout';
import LoginButton from '@/shared/ui/LoginButton';
import SectionErrorFallback from '@/shared/ui/SectionErrorFallback';

// ─────────────────────────────────────────────
// Mock: next/link, next/image, next/navigation
// ─────────────────────────────────────────────
jest.mock('next/link', () => {
  const Link = ({
    href,
    children,
    ...rest
  }: {
    href: string;
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <a href={typeof href === 'string' ? href : String(href)} {...rest}>
      {children}
    </a>
  );
  Link.displayName = 'Link';
  return Link;
});

jest.mock('next/image', () => {
  const NextImage = ({
    src,
    alt,
    width,
    height,
    className,
  }: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    className?: string;
  }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
    />
  );
  NextImage.displayName = 'NextImage';
  return NextImage;
});

jest.mock('next/navigation', () => ({
  useRouter: () => ({ back: jest.fn(), push: jest.fn() }),
  usePathname: () => '/',
}));

// motion/react mock: motion.div → plain div
jest.mock('motion/react', () => {
  const ActualReact = jest.requireActual<typeof React>('react');
  return {
    motion: {
      div: ActualReact.forwardRef(function MotionDiv(
        {
          children,
          className,
          style,
          ...rest
        }: React.HTMLAttributes<HTMLDivElement>,
        ref: React.Ref<HTMLDivElement>,
      ) {
        return (
          <div ref={ref} className={className} style={style} {...rest}>
            {children}
          </div>
        );
      }),
      span: function MotionSpan({
        className,
        style,
      }: React.HTMLAttributes<HTMLSpanElement>) {
        return <span className={className} style={style} />;
      },
    },
    AnimatePresence: ({ children }: { children: React.ReactNode }) => (
      <>{children}</>
    ),
  };
});

// sonner mock
jest.mock('sonner', () => ({
  toast: {
    error: jest.fn(),
    success: jest.fn(),
  },
  Toaster: ({
    position,
    toastOptions,
  }: {
    position?: string;
    toastOptions?: { className?: string };
  }) => (
    <div
      data-testid='toaster'
      data-position={position}
      data-class={toastOptions?.className}
    />
  ),
}));

// ─────────────────────────────────────────────────────────────────────────────
// C-01 ~ C-05: cn() 헬퍼
// ─────────────────────────────────────────────────────────────────────────────
describe('C-01~05: cn() 헬퍼', () => {
  // C-01
  it('C-01: 단일 문자열을 그대로 반환한다', () => {
    expect(cn('foo')).toBe('foo');
  });

  // C-02
  it('C-02: 여러 문자열을 공백으로 합친다', () => {
    expect(cn('foo', 'bar')).toBe('foo bar');
  });

  // C-03
  it('C-03: falsy 값은 무시한다', () => {
    expect(cn('foo', false, undefined, null, 'bar')).toBe('foo bar');
  });

  // C-04
  it('C-04: 조건부 객체를 처리한다', () => {
    expect(cn({ active: true, disabled: false })).toBe('active');
  });

  // C-05
  it('C-05: 빈 인수 목록이면 빈 문자열을 반환한다', () => {
    expect(cn()).toBe('');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// C-06 ~ C-14: Button
// ─────────────────────────────────────────────────────────────────────────────
describe('C-06~14: Button', () => {
  // C-06
  it('C-06: data-slot="button" 어트리뷰트가 있다', () => {
    render(<Button>클릭</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('data-slot', 'button');
  });

  // C-07
  it('C-07: 기본 type은 "button"이다', () => {
    render(<Button>클릭</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  // C-08
  it('C-08: disabled prop이 전달되면 버튼이 비활성화된다', () => {
    render(<Button disabled>클릭</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  // C-09
  it('C-09: onClick 이벤트가 호출된다', async () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>클릭</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  // C-10
  it('C-10: asChild=true면 button 대신 자식 요소로 렌더된다', () => {
    render(
      <Button asChild>
        <a href='https://example.com'>링크</a>
      </Button>,
    );
    expect(screen.getByRole('link')).toBeInTheDocument();
    expect(screen.queryByRole('button')).toBeNull();
  });

  // C-11
  it('C-11: buttonVariants는 함수로 export된다', () => {
    expect(typeof buttonVariants).toBe('function');
  });

  // C-12
  it('C-12: variant prop이 올바르게 적용된다 (string을 받음)', () => {
    // 클래스 해시는 검증하지 않고, 렌더 에러가 없는지만 확인
    const { container } = render(<Button variant='primary'>Primary</Button>);
    expect(container.querySelector('[data-slot="button"]')).toBeInTheDocument();
  });

  // C-13
  it('C-13: size prop이 올바르게 적용된다', () => {
    const { container } = render(<Button size='lg'>Large</Button>);
    expect(container.querySelector('[data-slot="button"]')).toBeInTheDocument();
  });

  // C-14
  it('C-14: className prop이 추가 적용된다', () => {
    render(<Button className='custom-cls'>클릭</Button>);
    expect(screen.getByRole('button').className).toContain('custom-cls');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// C-15 ~ C-18: Avatar
// ─────────────────────────────────────────────────────────────────────────────
describe('C-15~18: Avatar', () => {
  // C-15
  it('C-15: Avatar에 data-slot="avatar" 어트리뷰트가 있다', () => {
    const { container } = render(
      <Avatar>
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>,
    );
    expect(container.querySelector('[data-slot="avatar"]')).toBeInTheDocument();
  });

  // C-16: Radix AvatarImage는 JSDOM에서 이미지 로드가 안 되면 DOM에 마운트되지 않음 — 에러 없이 렌더되는지만 확인
  it('C-16: AvatarImage 컴포넌트가 에러 없이 렌더된다', () => {
    expect(() =>
      render(
        <Avatar>
          <AvatarImage src='/test.png' alt='test' />
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>,
      ),
    ).not.toThrow();
  });

  // C-17
  it('C-17: AvatarFallback에 data-slot="avatar-fallback" 어트리뷰트가 있다', () => {
    const { container } = render(
      <Avatar>
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>,
    );
    expect(
      container.querySelector('[data-slot="avatar-fallback"]'),
    ).toBeInTheDocument();
  });

  // C-18
  it('C-18: AvatarFallback이 텍스트 콘텐츠를 렌더한다', () => {
    render(
      <Avatar>
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>,
    );
    expect(screen.getByText('JD')).toBeInTheDocument();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// C-19 ~ C-21: Card
// ─────────────────────────────────────────────────────────────────────────────
describe('C-19~21: Card', () => {
  // C-19
  it('C-19: href 없으면 div로 렌더된다', () => {
    const { container } = render(<Card>내용</Card>);
    expect(container.firstChild?.nodeName).toBe('DIV');
  });

  // C-20
  it('C-20: href 있으면 a 태그로 렌더된다', () => {
    render(<Card href='/test'>내용</Card>);
    expect(screen.getByRole('link')).toHaveAttribute('href', '/test');
  });

  // C-21
  it('C-21: Card.Header와 Card.Content 서브컴포넌트가 존재한다', () => {
    expect(typeof Card.Header).toBe('function');
    expect(typeof Card.Content).toBe('function');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// C-22 ~ C-26: Dialog
// ─────────────────────────────────────────────────────────────────────────────
describe('C-22~26: Dialog', () => {
  const baseProps = {
    open: true,
    title: '제목',
    confirmText: '확인',
    onClose: jest.fn(),
    onConfirm: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // C-22
  it('C-22: open=false 이면 아무것도 렌더되지 않는다', () => {
    render(<Dialog {...baseProps} open={false} />);
    expect(screen.queryByRole('alertdialog')).toBeNull();
  });

  // C-23
  it('C-23: open=true 이면 role="alertdialog"가 렌더된다', () => {
    render(<Dialog {...baseProps} />);
    expect(screen.getByRole('alertdialog')).toBeInTheDocument();
  });

  // C-24
  it('C-24: title이 렌더된다', () => {
    render(<Dialog {...baseProps} />);
    expect(screen.getByText('제목')).toBeInTheDocument();
  });

  // C-25
  it('C-25: description이 있으면 렌더된다', () => {
    render(<Dialog {...baseProps} description='설명입니다' />);
    expect(screen.getByText('설명입니다')).toBeInTheDocument();
  });

  // C-26
  it('C-26: 취소 버튼 클릭 시 onClose가 호출된다', async () => {
    render(<Dialog {...baseProps} />);
    await userEvent.click(screen.getByText('취소'));
    expect(baseProps.onClose).toHaveBeenCalledTimes(1);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// C-27 ~ C-30: BottomSheet
// ─────────────────────────────────────────────────────────────────────────────
describe('C-27~30: BottomSheet', () => {
  // C-27
  it('C-27: children이 렌더된다', () => {
    render(<BottomSheet>바텀시트 내용</BottomSheet>);
    expect(screen.getByText('바텀시트 내용')).toBeInTheDocument();
  });

  // C-28
  it('C-28: href 없으면 닫기 button이 렌더된다', () => {
    render(<BottomSheet>내용</BottomSheet>);
    expect(screen.getByRole('button', { name: '닫기' })).toBeInTheDocument();
  });

  // C-29
  it('C-29: href 있으면 닫기 역할의 a 태그가 렌더된다', () => {
    render(<BottomSheet href='/back'>내용</BottomSheet>);
    expect(screen.getByRole('link', { name: '닫기' })).toBeInTheDocument();
  });

  // C-30
  it('C-30: onClose prop이 전달되면 닫기 클릭 시 호출된다', async () => {
    const onClose = jest.fn();
    render(<BottomSheet onClose={onClose}>내용</BottomSheet>);
    await userEvent.click(screen.getByRole('button', { name: '닫기' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// C-31 ~ C-34: Modal
// ─────────────────────────────────────────────────────────────────────────────
describe('C-31~34: Modal', () => {
  // C-31
  it('C-31: children이 렌더된다', () => {
    render(<Modal onClose={jest.fn()}>모달 내용</Modal>);
    expect(screen.getByText('모달 내용')).toBeInTheDocument();
  });

  // C-32: Modal은 오버레이 + 닫기 X 버튼 양쪽에 aria-label='닫기'가 붙어 있음 (원본 설계)
  it('C-32: onClose가 함수면 aria-label="닫기" button이 렌더된다', () => {
    render(<Modal onClose={jest.fn()}>내용</Modal>);
    const closeButtons = screen.getAllByRole('button', { name: '닫기' });
    expect(closeButtons.length).toBeGreaterThanOrEqual(1);
  });

  // C-33
  it('C-33: onClose 없이 href가 있으면 a 태그로 닫기가 렌더된다', () => {
    render(<Modal href='/back'>내용</Modal>);
    // 오버레이 + 닫기 버튼 모두 a 태그
    const links = screen.getAllByRole('link');
    expect(links.length).toBeGreaterThanOrEqual(1);
  });

  // C-34
  it('C-34: Modal.Header와 Modal.Footer 서브컴포넌트가 존재한다', () => {
    expect(typeof Modal.Header).toBe('function');
    expect(typeof Modal.Footer).toBe('function');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// C-35 ~ C-38: Tab
// ─────────────────────────────────────────────────────────────────────────────
describe('C-35~38: Tab', () => {
  const options = [
    { value: 'a', label: '탭A' },
    { value: 'b', label: '탭B' },
  ];

  // C-35
  it('C-35: 모든 탭 옵션이 렌더된다', () => {
    render(<Tab options={options} value='a' onChange={jest.fn()} />);
    expect(screen.getByText('탭A')).toBeInTheDocument();
    expect(screen.getByText('탭B')).toBeInTheDocument();
  });

  // C-36
  it('C-36: 탭 클릭 시 onChange가 해당 value로 호출된다', async () => {
    const onChange = jest.fn();
    render(<Tab options={options} value='a' onChange={onChange} />);
    await userEvent.click(screen.getByText('탭B'));
    expect(onChange).toHaveBeenCalledWith('b');
  });

  // C-37
  it('C-37: underline variant일 때 indicator가 인라인 style을 가진다', () => {
    const { container } = render(
      <Tab
        options={options}
        value='a'
        onChange={jest.fn()}
        variant='underline'
      />,
    );
    // indicator div는 style.width / style.left를 갖는다
    const indicator = container.querySelector('[style]');
    expect(indicator).not.toBeNull();
    expect((indicator as HTMLElement).style.width).toBeTruthy();
    expect((indicator as HTMLElement).style.left).toBeTruthy();
  });

  // C-38
  it('C-38: text variant일 때 indicator(underline track)가 렌더되지 않는다', () => {
    const { container } = render(
      <Tab options={options} value='a' onChange={jest.fn()} variant='text' />,
    );
    // underline variant에서만 나타나는 track div의 style 속성이 없어야 한다
    const styledDivs = container.querySelectorAll('[style]');
    expect(styledDivs.length).toBe(0);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// C-39 ~ C-42: ChipNavigation
// ─────────────────────────────────────────────────────────────────────────────
describe('C-39~42: ChipNavigation', () => {
  const tabs = [
    { key: 'all', label: '전체', href: '/all' },
    { key: 'lunch', label: '점심', href: '/lunch' },
  ];

  // C-39
  it('C-39: 모든 탭이 링크로 렌더된다', () => {
    render(<ChipNavigation tabs={tabs} currentTabKey='all' />);
    expect(screen.getAllByRole('link')).toHaveLength(2);
  });

  // C-40
  it('C-40: 현재 탭(currentTabKey)의 링크가 올바른 href를 가진다', () => {
    render(<ChipNavigation tabs={tabs} currentTabKey='lunch' />);
    expect(screen.getByText('점심').closest('a')).toHaveAttribute(
      'href',
      '/lunch',
    );
  });

  // C-41
  it('C-41: variant="black" prop이 렌더 에러 없이 작동한다', () => {
    expect(() =>
      render(
        <ChipNavigation tabs={tabs} currentTabKey='all' variant='black' />,
      ),
    ).not.toThrow();
  });

  // C-42
  it('C-42: size="small" prop이 렌더 에러 없이 작동한다', () => {
    expect(() =>
      render(<ChipNavigation tabs={tabs} currentTabKey='all' size='small' />),
    ).not.toThrow();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// C-43 ~ C-46: SegmentedControl
// ─────────────────────────────────────────────────────────────────────────────
describe('C-43~46: SegmentedControl', () => {
  const options = [
    { value: 'one', label: '하나' },
    { value: 'two', label: '둘' },
  ];

  // C-43
  it('C-43: 모든 옵션이 버튼으로 렌더된다', () => {
    render(
      <SegmentedControl options={options} value='one' onChange={jest.fn()} />,
    );
    expect(screen.getAllByRole('button')).toHaveLength(2);
  });

  // C-44
  it('C-44: 버튼 클릭 시 onChange가 해당 value로 호출된다', async () => {
    const onChange = jest.fn();
    render(
      <SegmentedControl options={options} value='one' onChange={onChange} />,
    );
    await userEvent.click(screen.getByText('둘'));
    expect(onChange).toHaveBeenCalledWith('two');
  });

  // C-45
  it('C-45: 선택된 버튼과 비선택 버튼이 DOM에 모두 존재한다', () => {
    render(
      <SegmentedControl options={options} value='one' onChange={jest.fn()} />,
    );
    expect(screen.getByText('하나')).toBeInTheDocument();
    expect(screen.getByText('둘')).toBeInTheDocument();
  });

  // C-46
  it('C-46: className prop이 최상위 div에 반영된다', () => {
    const { container } = render(
      <SegmentedControl
        options={options}
        value='one'
        onChange={jest.fn()}
        className='custom'
      />,
    );
    expect(container.firstChild).toHaveClass('custom');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// C-47: Skeleton
// ─────────────────────────────────────────────────────────────────────────────
describe('C-47: Skeleton', () => {
  it('C-47: data-slot="skeleton" 어트리뷰트가 있다', () => {
    const { container } = render(<Skeleton />);
    expect(
      container.querySelector('[data-slot="skeleton"]'),
    ).toBeInTheDocument();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// C-48: AnimatedCard
// ─────────────────────────────────────────────────────────────────────────────
describe('C-48: AnimatedCard', () => {
  it('C-48: className prop이 그대로 motion.div에 전달된다', () => {
    const { container } = render(
      <AnimatedCard index={0} className='my-custom'>
        내용
      </AnimatedCard>,
    );
    expect(container.firstChild).toHaveClass('my-custom');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// C-49 ~ C-50: Section
// ─────────────────────────────────────────────────────────────────────────────
describe('C-49~50: Section', () => {
  // C-49
  it('C-49: children이 렌더된다', () => {
    render(<Section>섹션 내용</Section>);
    expect(screen.getByText('섹션 내용')).toBeInTheDocument();
  });

  // C-50
  it('C-50: Section.Header와 Section.Content 서브컴포넌트가 존재한다', () => {
    expect(typeof Section.Header).toBe('function');
    expect(typeof Section.Content).toBe('function');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// C-51: Title
// ─────────────────────────────────────────────────────────────────────────────
describe('C-51: Title', () => {
  it('C-51: children이 p 태그로 렌더된다', () => {
    render(<Title>타이틀</Title>);
    const el = screen.getByText('타이틀');
    expect(el.tagName).toBe('P');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// C-52: Snackbar / snackbar
// ─────────────────────────────────────────────────────────────────────────────
describe('C-52: Snackbar', () => {
  it('C-52a: Snackbar 컴포넌트가 렌더 에러 없이 작동한다', () => {
    expect(() => render(<Snackbar />)).not.toThrow();
  });

  it('C-52b: snackbar.error는 함수다', () => {
    expect(typeof snackbar.error).toBe('function');
  });

  it('C-52c: snackbar.success는 함수다', () => {
    expect(typeof snackbar.success).toBe('function');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// C-53: Select exports
// ─────────────────────────────────────────────────────────────────────────────
describe('C-53: Select exports', () => {
  it('C-53: 모든 Select 서브컴포넌트가 export된다', () => {
    expect(typeof Select).toBe('function');
    expect(typeof SelectContent).toBe('function');
    expect(typeof SelectGroup).toBe('function');
    expect(typeof SelectItem).toBe('function');
    expect(typeof SelectLabel).toBe('function');
    expect(typeof SelectSeparator).toBe('function');
    expect(typeof SelectTrigger).toBe('function');
    expect(typeof SelectValue).toBe('function');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// C-54: SectionErrorFallback (shared/ui)
// ─────────────────────────────────────────────────────────────────────────────
describe('C-54: SectionErrorFallback', () => {
  it('C-54a: 에러 메시지 텍스트가 렌더된다', () => {
    render(<SectionErrorFallback error={new Error('err')} reset={jest.fn()} />);
    expect(screen.getByText('불러오지 못했어요')).toBeInTheDocument();
  });

  it('C-54b: "다시 시도" 버튼 클릭 시 reset이 호출된다', async () => {
    const reset = jest.fn();
    render(<SectionErrorFallback error={new Error('err')} reset={reset} />);
    await userEvent.click(screen.getByText('다시 시도'));
    expect(reset).toHaveBeenCalledTimes(1);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// C-55: LoginButton (shared/ui)
// ─────────────────────────────────────────────────────────────────────────────
describe('C-55: LoginButton', () => {
  const defaultProps = {
    iconSrc: '/icon.png',
    iconAlt: '아이콘',
    children: '카카오 로그인',
    className: 'kakao-btn',
  };

  // C-55a
  it('C-55a: 버튼이 렌더된다', () => {
    render(<LoginButton {...defaultProps} />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  // C-55b
  it('C-55b: 아이콘 이미지가 렌더된다', () => {
    render(<LoginButton {...defaultProps} />);
    expect(screen.getByAltText('아이콘')).toBeInTheDocument();
  });

  // C-55c
  it('C-55c: children 텍스트가 렌더된다', () => {
    render(<LoginButton {...defaultProps} />);
    expect(screen.getByText('카카오 로그인')).toBeInTheDocument();
  });

  // C-55d
  it('C-55d: onClick prop이 전달되면 클릭 시 호출된다', async () => {
    const onClick = jest.fn();
    render(<LoginButton {...defaultProps} onClick={onClick} />);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// C-56: AuthLayout (shared/ui)
// ─────────────────────────────────────────────────────────────────────────────
describe('C-56: AuthLayout', () => {
  // C-56a
  it('C-56a: AuthPageWrapper가 main 태그로 렌더된다', () => {
    render(<AuthPageWrapper>내용</AuthPageWrapper>);
    expect(screen.getByRole('main')).toBeInTheDocument();
  });

  // C-56b
  it('C-56b: AuthPageWrapper children이 렌더된다', () => {
    render(<AuthPageWrapper>페이지 내용</AuthPageWrapper>);
    expect(screen.getByText('페이지 내용')).toBeInTheDocument();
  });

  // C-56c
  it('C-56c: showTopGradient=true 이면 상단 그라디언트 div가 렌더된다', () => {
    const { container } = render(
      <AuthPageWrapper showTopGradient>내용</AuthPageWrapper>,
    );
    // 그라디언트 div는 pointer-events-none 등으로 구분 — children 외 div가 하나 더 있어야 함
    const divs = container.querySelectorAll('main > div');
    expect(divs.length).toBeGreaterThanOrEqual(1);
  });

  // C-56d
  it('C-56d: AuthCard children이 렌더된다', () => {
    render(<AuthCard>카드 내용</AuthCard>);
    expect(screen.getByText('카드 내용')).toBeInTheDocument();
  });

  // C-56e
  it('C-56e: AuthCard에 maxWidth style이 적용된다', () => {
    const { container } = render(<AuthCard maxWidth={360}>내용</AuthCard>);
    const motionDiv = container.firstChild as HTMLElement;
    expect(motionDiv.style.maxWidth).toBe('360px');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// NF-01: 공개 API exports 불변 검증
// ─────────────────────────────────────────────────────────────────────────────
describe('NF-01: 공개 API exports 불변', () => {
  it('design-system index에서 필수 exports가 모두 존재한다', async () => {
    const ds = await import('@kiryong/design-system');
    const requiredExports = [
      'cn',
      'Button',
      'buttonVariants',
      'Avatar',
      'AvatarImage',
      'AvatarFallback',
      'Snackbar',
      'snackbar',
      'AnimatedCard',
      'BottomSheet',
      'Card',
      'Dialog',
      'ChipNavigation',
      'Modal',
      'Section',
      'SegmentedControl',
      'Skeleton',
      'Tab',
      'Title',
      'Select',
      'SelectContent',
      'SelectGroup',
      'SelectItem',
      'SelectLabel',
      'SelectSeparator',
      'SelectTrigger',
      'SelectValue',
    ];
    for (const name of requiredExports) {
      expect(ds).toHaveProperty(name);
    }
  });

  it('shared/ui index에서 필수 exports가 모두 존재한다', async () => {
    const ui = await import('@/shared/ui');
    const requiredExports = [
      'AsyncBoundary',
      'Loader',
      'SectionErrorFallback',
      'LoginButton',
      'ExternalLink',
      'GoogleAdSlot',
      'AuthPageWrapper',
      'AuthCard',
    ];
    for (const name of requiredExports) {
      expect(ui).toHaveProperty(name);
    }
  });
});
