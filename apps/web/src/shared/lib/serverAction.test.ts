import { runServerAction } from './serverAction';

describe('runServerAction', () => {
  it('작업이 성공하면 success: true를 반환한다', async () => {
    const fn = jest.fn().mockResolvedValue(undefined);

    await expect(runServerAction(fn, '실패')).resolves.toEqual({
      success: true,
    });
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('Error가 throw되면 그 메시지를 반환한다', async () => {
    await expect(
      runServerAction(() => Promise.reject(new Error('서버 오류')), '실패'),
    ).resolves.toEqual({ success: false, error: '서버 오류' });
  });

  it('Error가 아닌 값이 throw되면 기본 메시지를 반환한다', async () => {
    await expect(
      runServerAction(() => Promise.reject({ status: 500 }), '기본 메시지'),
    ).resolves.toEqual({ success: false, error: '기본 메시지' });
  });
});
