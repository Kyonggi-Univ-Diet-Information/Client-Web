import { AppBarTitle } from '@/widgets/layout';

import { fetchUserFavMenu } from '@/features/user/api/fetchUserFavMenu';

import FavMenuListClient from './FavMenuListClient';

export default async function UserFavMenuPage() {
  const data = await fetchUserFavMenu(0);
  const items = data?.content ?? [];

  return (
    <>
      <AppBarTitle title='찜한 메뉴' />
      <FavMenuListClient initialItems={items} />
    </>
  );
}
