'use client';

import { Dialog, snackbar } from '@kiryong/design-system';
import { XIcon } from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  type ChangeEvent,
  type ReactNode,
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  FormProvider,
  useController,
  useForm,
  useFormContext,
  useFormState,
  useWatch,
} from 'react-hook-form';
import { useSWRConfig } from 'swr';

import { useAuth } from '@/features/auth/model/useIsAuthenticated';
import { submitReview } from '@/features/review/api/submitReview';
import { uploadReviewImages } from '@/features/review/api/uploadReviewImages';
import {
  createReviewAttemptId,
  getReviewErrorType,
  parseReviewReferrer,
  REVIEW_REFERRER_QUERY_KEY,
  REVIEW_FLOW_VERSION,
} from '@/features/review/model/reviewFunnel';

import type { ReviewKeywords } from '@/entities/review/api/api.type';
import {
  EMPTY_REVIEW_KEYWORDS,
  REVIEW_KEYWORD_GROUPS,
} from '@/entities/review/model/reviewKeywords';

import { type FoodCourt, FOOD_COURT_ID, FOOD_COURT_NAME } from '@/shared/api';
import { cn } from '@/shared/lib';
import { trackEvent } from '@/shared/lib/ga4';
import { isNativeApp, pickNativePhoto } from '@/shared/lib/nativeBridge';
import { createMutateMatcher, reviewKeys } from '@/shared/lib/queryKey';
import type { ServerActionResult } from '@/shared/lib/serverAction';
import { isPhotoReviewEnabled } from '@/shared/utils/version';

import CameraIcon from '../../../public/icons/icon-camera.svg';
import CheckIcon from '../../../public/icons/icon-check.svg';
import MoodGoodIcon from '../../../public/icons/icon-mood-good.svg';
import StarEmptyLgIcon from '../../../public/icons/icon-star-empty-lg.svg';
import StarFilledLgIcon from '../../../public/icons/icon-star-filled-lg.svg';

const MAX_CONTENT_LENGTH = 1000;
const MAX_PHOTOS = 3;

const readAsDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

interface ReviewWriteFormProps {
  foodCourt: FoodCourt;
  foodId: number;
  menuName: string;
  price: number;
  menuImage: ReactNode;
}

interface ReviewWriteValues {
  rating: number | null;
  content: string;
  photos: string[];
  keywords: ReviewKeywords;
}

interface ReviewDraft {
  rating: number | null;
  content: string;
  keywords: ReviewKeywords;
}

const getDraftKey = (foodId: number) => `review_write_draft_${foodId}`;

export default function ReviewWriteForm({
  foodCourt,
  foodId,
  menuName,
  price,
  menuImage,
}: ReviewWriteFormProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { mutate } = useSWRConfig();
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const draftKey = getDraftKey(foodId);
  const attemptRef = useRef<{
    id: string;
    startedAt: number;
    step1Completed: boolean;
    submitted: boolean;
  } | null>(null);
  const referrer = parseReviewReferrer(
    searchParams.get(REVIEW_REFERRER_QUERY_KEY),
  );
  const getFunnelParams = () => ({
    referrer: referrer,
    flow_version: REVIEW_FLOW_VERSION,
    attempt_id: attemptRef.current?.id ?? '',
  });
  const form = useForm<ReviewWriteValues>({
    mode: 'onChange',
    defaultValues: {
      rating: null,
      content: '',
      photos: [],
      keywords: EMPTY_REVIEW_KEYWORDS,
    },
  });
  const [state, formAction, isPending] = useActionState(
    async (prev: ServerActionResult | null, values: ReviewWriteValues) => {
      const formData = new FormData();
      formData.append('foodId', String(foodId));
      formData.append('foodCourt', foodCourt);
      formData.append('rating', String(values.rating));
      formData.append('content', values.content);
      Object.entries(values.keywords).forEach(([key, level]) => {
        if (level !== null) formData.append(key, String(level));
      });
      try {
        const images = await Promise.all(
          values.photos.map(async src => (await fetch(src)).blob()),
        );
        const keys = await uploadReviewImages(images);
        keys.forEach(key => formData.append('imageKeys', key));
      } catch (error) {
        const errorType = getReviewErrorType(error);
        return {
          success: false,
          error:
            error instanceof Error ? error.message : '사진 업로드에 실패했어요',
          errorType: errorType === 'unknown' ? 'server' : errorType,
        };
      }
      try {
        return await submitReview(prev, formData);
      } catch (error) {
        return {
          success: false,
          error: '리뷰 등록에 실패했습니다',
          errorType: getReviewErrorType(error),
        };
      }
    },
    null,
  );

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(draftKey);
      if (!saved) return;
      const draft: ReviewDraft = JSON.parse(saved);
      if (draft.rating !== null) form.setValue('rating', draft.rating);
      if (draft.content) form.setValue('content', draft.content);
      if (draft.keywords)
        form.setValue('keywords', { ...EMPTY_REVIEW_KEYWORDS, ...draft.keywords });
      sessionStorage.removeItem(draftKey);
    } catch {
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (attemptRef.current) return;
    attemptRef.current = {
      id: createReviewAttemptId(),
      startedAt: Date.now(),
      step1Completed: false,
      submitted: false,
    };
    trackEvent('review_start', getFunnelParams());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (state?.error) {
      trackEvent('review_submit_error', {
        ...getFunnelParams(),
        error_type: state.errorType ?? 'server',
        error_message: state.error,
      });
      snackbar.error(state.error);
    } else if (state?.success) {
      const { rating, content, photos, keywords } = form.getValues();
      const attempt = attemptRef.current;
      if (attempt && !attempt.submitted) {
        attempt.submitted = true;
        trackEvent('review_submit_success', {
          ...getFunnelParams(),
          menu_id: String(foodId),
          rating: rating ?? 0,
          content_length: content.length,
          language: navigator.language || 'ko',
          duration_sec: Math.round((Date.now() - attempt.startedAt) / 1000),
          keyword_count: Object.values(keywords).filter(level => level !== null)
            .length,
          photo_count: photos.length,
        });
      }
      mutate(
        createMutateMatcher(
          reviewKeys.all(),
          reviewKeys.byFood(foodCourt, foodId),
        ),
      );
      router.replace(`/review/${FOOD_COURT_ID[foodCourt]}/${foodId}`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  const lastSubmitAtRef = useRef(0);

  const onSubmit = form.handleSubmit(values => {
    const now = Date.now();
    if (now - lastSubmitAtRef.current < 1000) return;
    lastSubmitAtRef.current = now;

    if (isAuthLoading) return;
    if (!isAuthenticated) {
      try {
        const draft: ReviewDraft = {
          rating: values.rating,
          content: values.content,
          keywords: values.keywords,
        };
        sessionStorage.setItem(draftKey, JSON.stringify(draft));
      } catch {
      }
      setShowLoginDialog(true);
      return;
    }
    startTransition(() => formAction(values));
  });

  const keywords = useWatch({ control: form.control, name: 'keywords' });
  const rating = useWatch({ control: form.control, name: 'rating' });
  const hasKeyword = Object.values(keywords).some(level => level !== null);
  const canProceed = rating !== null && hasKeyword;
  const step =
    searchParams.get('step') === 'detail' && canProceed ? 'detail' : 'keyword';

  const menuSummary = (
    <div className='flex gap-2.5'>
      {menuImage}
      <div className='flex flex-col gap-3'>
        <div className='flex flex-col gap-1 px-1'>
          {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
          <div className='flex items-center gap-[9px] text-sm leading-21 tracking-tight-3 text-grey-800'>
            <span>{FOOD_COURT_NAME[foodCourt]}</span>
            <span>{price.toLocaleString()}원</span>
          </div>
          <p className='text-base leading-6 font-semibold tracking-tight-4 text-grey-900'>
            {menuName}
          </p>
        </div>
        <RatingField />
      </div>
    </div>
  );

  if (step === 'keyword') {
    return (
      <FormProvider {...form}>
        <div className='flex min-h-0 flex-1 flex-col'>
          <div className='min-h-0 flex-1 overflow-y-auto overscroll-contain'>
            {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
            <section className='flex flex-col gap-[38px] bg-white px-5 pt-[30px] pb-8'>
              <h2 className='flex gap-0.5 text-title-lg leading-8 font-semibold tracking-tight-6 text-grey-800'>
                <span>
                  식사는
                  <br />
                  어떠셨나요?
                </span>
                <span className='text-2xl leading-normal font-bold text-primary-500'>
                  *
                </span>
              </h2>
              {menuSummary}
            </section>

            {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
            <section className='border-t-2 border-grey-100 bg-white px-5 pt-[46px] pb-40'>
              <KeywordField />
            </section>
          </div>

          <div className='shrink-0 border-t border-grey-100 bg-white px-5 pt-3 pb-safe-24'>
            <button
              type='button'
              disabled={!canProceed}
              onClick={() => {
                const attempt = attemptRef.current;
                if (attempt && !attempt.step1Completed) {
                  attempt.step1Completed = true;
                  trackEvent('review_step1_complete', getFunnelParams());
                }
                const nextParams = new URLSearchParams(searchParams.toString());
                nextParams.set('step', 'detail');
                router.push(`${pathname}?${nextParams.toString()}`);
              }}
              // eslint-disable-next-line tailwindcss/no-arbitrary-value
              className='flex h-[46px] w-full cursor-pointer items-center justify-center rounded-lg bg-kakao-label text-base leading-6 font-semibold text-white disabled:cursor-default disabled:opacity-40'
            >
              다음
            </button>
          </div>
        </div>
      </FormProvider>
    );
  }

  const loginReturnHref = (() => {
    const qs = searchParams.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  })();

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className='flex min-h-0 flex-1 flex-col'>
        <div className='min-h-0 flex-1 overflow-y-auto overscroll-contain'>
          {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
          <section className='border-b border-grey-100 bg-white px-5 py-[26px]'>
            {menuSummary}
          </section>
          <section className='flex flex-col gap-4 bg-white px-5 py-4'>
            <ContentField />
            <PhotoField />
          </section>
        </div>

        <div className='shrink-0 border-t border-grey-100 bg-white px-5 pt-3 pb-safe-24'>
          <SubmitButton isPending={isPending} />
        </div>
      </form>

      <Dialog
        open={showLoginDialog}
        title='로그인이 필요해요'
        description='작성한 내용은 로그인 후에도 그대로 유지돼요.'
        confirmText='로그인하기'
        onClose={() => setShowLoginDialog(false)}
        onConfirm={() => {
          window.location.href = `/auth/login?returnUrl=${encodeURIComponent(loginReturnHref)}`;
        }}
      />
    </FormProvider>
  );
}

function RatingField() {
  const { field } = useController<ReviewWriteValues, 'rating'>({
    name: 'rating',
    rules: { validate: v => v !== null },
  });

  return (
    <div className='flex items-center' role='radiogroup' aria-label='별점'>
      {Array.from({ length: 5 }).map((_, i) => (
        <button
          key={i}
          type='button'
          role='radio'
          aria-checked={field.value === i + 1}
          aria-label={`${i + 1}점`}
          onClick={() => field.onChange(i + 1)}
          className='-mr-0.5 cursor-pointer last:mr-0'
        >
          {i < (field.value ?? 0) ? <StarFilledLgIcon /> : <StarEmptyLgIcon />}
        </button>
      ))}
    </div>
  );
}

function KeywordField() {
  const { field } = useController<ReviewWriteValues, 'keywords'>({
    name: 'keywords',
    rules: { validate: v => Object.values(v).some(level => level !== null) },
  });

  return (
    <div className='flex flex-col gap-11'>
      {REVIEW_KEYWORD_GROUPS.map(({ key, question, options }) => (
        <div key={key} className='flex flex-col gap-4'>
          <h2 className='pl-1 text-xl leading-7 font-semibold tracking-tight-6 text-grey-800'>
            {question}
          </h2>
          {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
          <div className='flex gap-[7px]' role='group' aria-label={question}>
            {options.map(({ level, label }) => {
              const selected = field.value[key] === level;
              return (
                <button
                  key={level}
                  type='button'
                  aria-pressed={selected}
                  onClick={() =>
                    field.onChange({
                      ...field.value,
                      [key]: selected ? null : level,
                    })
                  }
                  className={cn(
                    // eslint-disable-next-line tailwindcss/no-arbitrary-value
                    'flex flex-1 cursor-pointer items-center justify-center gap-2 border-[1.8px] py-2 text-base leading-5 font-medium',
                    selected
                      ? 'border-primary-500 text-primary-500'
                      : 'border-grey-100 text-grey-400',
                  )}
                >
                  {label}
                  {selected && <CheckIcon aria-hidden />}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function ContentField() {
  const { register, control } = useFormContext<ReviewWriteValues>();
  const content = useWatch({ control, name: 'content' });

  return (
    <div className='flex flex-col gap-4'>
      <div className='flex items-center gap-1.5'>
        <h2 className='text-lg leading-6 font-semibold tracking-tight-4 text-grey-900'>
          더 남길 이야기가 있나요?
        </h2>
        <span className='text-xs leading-18 text-grey-400'>선택</span>
      </div>
      {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
      <div className='relative h-[152px] rounded-lg border border-grey-200 bg-white'>
        <textarea
          {...register('content')}
          maxLength={MAX_CONTENT_LENGTH}
          placeholder='식감, 재료 등 음식에 대한 리뷰를 자유롭게 적어주세요'
          className='size-full resize-none rounded-lg px-3.5 pt-3 pb-10 text-sm leading-6 tracking-tight-3 text-grey-900 outline-none placeholder:text-grey-400'
        />
        <p className='absolute right-3 bottom-3 text-xs leading-18'>
          <span className='text-grey-500'>
            {content.length.toLocaleString()}{' '}
          </span>
          <span className='text-grey-300'>
            / {MAX_CONTENT_LENGTH.toLocaleString()}
          </span>
        </p>
      </div>
    </div>
  );
}

function PhotoField() {
  const { control, getValues, setValue } = useFormContext<ReviewWriteValues>();
  const photos = useWatch({ control, name: 'photos' });
  const [isPicking, setIsPicking] = useState(false);
  const [canAttachPhoto, setCanAttachPhoto] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setCanAttachPhoto(isPhotoReviewEnabled());
  }, []);

  const addPhotos = (dataUrls: string[]) => {
    setValue(
      'photos',
      [...getValues('photos'), ...dataUrls].slice(0, MAX_PHOTOS),
    );
  };

  const handleAttachClick = async () => {
    if (photos.length >= MAX_PHOTOS || isPicking) return;
    if (!isNativeApp()) {
      fileInputRef.current?.click();
      return;
    }
    setIsPicking(true);
    const dataUrl = await pickNativePhoto();
    setIsPicking(false);
    if (dataUrl) addPhotos([dataUrl]);
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).slice(
      0,
      MAX_PHOTOS - photos.length,
    );
    e.target.value = '';
    addPhotos(await Promise.all(files.map(readAsDataUrl)));
  };

  if (!canAttachPhoto) return null;

  return (
    <>
      <button
        type='button'
        onClick={handleAttachClick}
        disabled={photos.length >= MAX_PHOTOS || isPicking}
        // eslint-disable-next-line tailwindcss/no-arbitrary-value
        className='flex h-[46px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-grey-500 bg-white text-sm leading-21 font-medium text-grey-900 disabled:cursor-default disabled:opacity-50'
      >
        <CameraIcon />
        <span>사진 첨부하기</span>
        <span className='tracking-tight-3'>
          {photos.length}/{MAX_PHOTOS}
        </span>
      </button>
      {photos.length > 0 && (
        <ul className='flex gap-2'>
          {photos.map((src, i) => (
            // eslint-disable-next-line tailwindcss/no-arbitrary-value
            <li key={i} className='relative size-[84px]'>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`첨부한 사진 ${i + 1}`}
                className='size-full rounded object-cover'
              />
              <button
                type='button'
                onClick={() =>
                  setValue(
                    'photos',
                    getValues('photos').filter((_, j) => j !== i),
                  )
                }
                // eslint-disable-next-line tailwindcss/no-arbitrary-value
                className='absolute top-1 right-1 flex size-[22px] cursor-pointer items-center justify-center rounded-full bg-grey-900 text-white'
                aria-label={`사진 ${i + 1} 삭제`}
              >
                <XIcon size={12} />
              </button>
            </li>
          ))}
        </ul>
      )}
      <input
        ref={fileInputRef}
        type='file'
        accept='image/jpeg,image/png,image/webp'
        multiple
        hidden
        onChange={handleFileChange}
      />
      <p className='flex items-center gap-2 rounded-lg bg-grey-50 p-3 text-body-sm leading-19 tracking-tight-2 text-grey-500'>
        <MoodGoodIcon />
        직접 찍은 음식 사진은 메뉴 선택에 도움이 돼요!
      </p>
    </>
  );
}

function SubmitButton({ isPending }: { isPending: boolean }) {
  const { control } = useFormContext<ReviewWriteValues>();
  const { isValid } = useFormState({ control });

  return (
    <button
      type='submit'
      disabled={!isValid || isPending}
      className={cn(
        // eslint-disable-next-line tailwindcss/no-arbitrary-value
        'flex h-[46px] w-full cursor-pointer items-center justify-center rounded-lg bg-kakao-label text-base leading-6 font-semibold text-white',
        'disabled:cursor-default disabled:opacity-40',
      )}
    >
      {isPending ? (
        <span className='size-4 animate-spin rounded-full border-2 border-white/30 border-t-white' />
      ) : (
        '리뷰 등록하기'
      )}
    </button>
  );
}

