import { fireEvent, render, screen } from '@testing-library/react';

import ErrorBoundary, { type ErrorFallbackProps } from './ErrorBoundary';

function Fallback({ error, reset }: ErrorFallbackProps) {
  return (
    <div>
      <p>{error.message}</p>
      <button onClick={reset}>다시 시도</button>
    </div>
  );
}

let shouldThrow = true;

function Thrower() {
  if (shouldThrow) throw new Error('터졌어요');
  return <p>정상</p>;
}

describe('ErrorBoundary', () => {
  beforeEach(() => {
    shouldThrow = true;
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('에러가 없으면 children을 렌더한다', () => {
    shouldThrow = false;
    render(
      <ErrorBoundary fallback={Fallback}>
        <Thrower />
      </ErrorBoundary>,
    );

    expect(screen.getByText('정상')).toBeInTheDocument();
  });

  it('에러가 나면 fallback에 error를 넘겨 렌더한다', () => {
    render(
      <ErrorBoundary fallback={Fallback}>
        <Thrower />
      </ErrorBoundary>,
    );

    expect(screen.getByText('터졌어요')).toBeInTheDocument();
  });

  it('reset을 호출하면 children을 다시 렌더한다', () => {
    render(
      <ErrorBoundary fallback={Fallback}>
        <Thrower />
      </ErrorBoundary>,
    );
    expect(screen.getByText('터졌어요')).toBeInTheDocument();

    shouldThrow = false;
    fireEvent.click(screen.getByText('다시 시도'));

    expect(screen.getByText('정상')).toBeInTheDocument();
  });
});
