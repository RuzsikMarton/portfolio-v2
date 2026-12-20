'use client';

import { usePathname, useRouter } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { IconCheck, IconChevronDown, IconWorld } from '@tabler/icons-react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import Flag from '../ui/flag';
import { animate } from 'animejs';

const LanguageSelector = ({ onSelect }: { onSelect?: () => void }) => {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations('language');
  const containerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  const languages: { code: 'sk' | 'en' | 'hu'; lang: string }[] = [
    { code: 'sk', lang: t('sk') },
    { code: 'en', lang: t('en') },
    { code: 'hu', lang: t('hu') },
  ];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animation: ReturnType<typeof animate> | null = null;
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isMobile && !prefersReducedMotion) {
      animation = animate(container, {
        opacity: [0, 1],
        translateY: [-50, 0],
        delay: 600,
        duration: 600,
        ease: 'easeOutQuad',
      });
    } else {
      container.style.opacity = '1';
      container.style.transform = 'none';
    }
    const handlePointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      animation?.revert();
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative z-20">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-accent px-4 py-2 text-base font-semibold text-accent-ink transition-all duration-150 hover:bg-hover active:scale-[0.97]"
      >
        <IconWorld className="mr-1" />

        {t(locale)}

        <IconChevronDown
          className={cn('transition-transform duration-200', open && 'rotate-180')}
        />
      </button>

      <div
        aria-hidden={!open}
        className={cn(
          'absolute left-1/2 top-full z-10 mt-2 min-w-36',
          '-translate-x-1/2 rounded-md border border-accent bg-bg',
          'transition-[opacity,translate,visibility] duration-200 ease-out',
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        )}
      >
        <div className="px-3 py-2 text-sm">{t('language')}</div>

        <div className="flex flex-col gap-1 px-0.5 py-0.5">
          {languages.map((language) => (
            <button
              key={language.code}
              type="button"
              className={cn(
                'flex w-full cursor-pointer items-center gap-4 rounded bg-bg px-4 py-2 text-left text-sm transition-colors duration-150 hover:bg-accent',
                locale === language.code && 'font-bold'
              )}
              onClick={() => {
                setOpen(false);
                onSelect?.();

                if (locale !== language.code) {
                  router.replace(pathname ?? '/', {
                    locale: language.code,
                  });
                }
              }}
            >
              <Flag locale={language.code} size={16} />

              {language.lang}
              {locale === language.code && (
                <IconCheck size={16} className="ml-auto mr-2 shrink-0 text-ink" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LanguageSelector;
