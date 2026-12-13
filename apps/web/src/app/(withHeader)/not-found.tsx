import { Title } from '@kiryong/design-system';
import { Button } from '@kiryong/design-system';
import Link from 'next/link';

import * as styles from './not-found.css';

export default function NotFound() {
  return (
    <div className={styles.container}>
      <Title>페이지를 찾을 수 없어요</Title>
      <p className={styles.description}>
        잘못된 접근입니다. 경로를 확인해주세요.
      </p>
      <Link href='/'>
        <Button variant='default' size='lg'>
          홈으로 돌아가기
        </Button>
      </Link>
    </div>
  );
}
