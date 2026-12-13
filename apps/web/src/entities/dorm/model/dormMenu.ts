import type { DormMenuStatus } from '../api/api.type';

export type DormMenu = {
  id: number;
  dietFoodDTO: {
    id: number;
    name: string;
    nameEn: string;
    type: string | null;
  };
};

export function getDisplayStatus({
  status,
  isWeekend,
  isWeekMenuUploaded,
}: {
  status: DormMenuStatus | undefined;
  isWeekend: boolean;
  isWeekMenuUploaded: boolean;
}): DormMenuStatus {
  if (status === 'OPEN') return 'OPEN';
  if (isWeekend) return 'CLOSED';
  // 주간 메뉴가 업로드되기 전에는 서버가 CLOSED를 내려줄 수 있어, 미운영이 아닌 정보 없음으로 본다
  if (!isWeekMenuUploaded || !status) return 'NO_DATA';
  return status;
}
