'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import {
  SearchIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ExternalLinkIcon,
} from './Icons';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/app/hooks/useLanguage';

export type ProjectScreen = {
  label: string;
  imageUrl: string;
  caption: string;
};

type ProjectScreenShowcaseProps = {
  screens: ProjectScreen[];
  title: string;
  demoUrl?: string;
  defaultImageUrl?: string;
  defaultImageAlt?: string;
};

function extractDomain(url?: string): string {
  if (!url) return 'app.local';
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url.replace(/^https?:\/\//, '').split('/')[0] || 'app.local';
  }
}

export function ProjectScreenShowcase({
  screens,
  title,
  demoUrl,
  defaultImageUrl,
  defaultImageAlt,
}: ProjectScreenShowcaseProps) {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [slideNonce, setSlideNonce] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  // As telas são empilhadas em camadas com opacity-0: o lazy loading do navegador
  // não as considera visíveis e elas nunca carregam. Montar apenas as telas já
  // visitadas resolve o carregamento sem baixar as cinco de uma vez.
  // Guardamos o maior índice visitado: voltar a uma tela anterior já a mantém montada.
  const [visitedUpTo, setVisitedUpTo] = useState(0);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const modalRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const items =
    screens && screens.length > 0
      ? screens
      : defaultImageUrl
        ? [
            {
              label: t.showcase.overview,
              imageUrl: defaultImageUrl,
              caption: defaultImageAlt ?? `Interface de ${title}`,
            },
          ]
        : [];

  const total = items.length;

  const goTo = useCallback((index: number, nextDirection?: 'next' | 'prev') => {
    setCurrentIndex((prev) => {
      if (prev === index) return prev;
      setDirection(nextDirection ?? (index > prev ? 'next' : 'prev'));
      setSlideNonce((nonce) => nonce + 1);
      return index;
    });
    setVisitedUpTo((prev) => (index > prev ? index : prev));
  }, []);

  const nextSlide = useCallback(() => {
    goTo((currentIndex + 1) % total, 'next');
  }, [currentIndex, goTo, total]);

  const prevSlide = useCallback(() => {
    goTo((currentIndex - 1 + total) % total, 'prev');
  }, [currentIndex, goTo, total]);

  const handleOpenModal = useCallback(() => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }

    setIsModalOpen(true);
    setIsClosing(false);
  }, []);

  const handleCloseModal = useCallback(() => {
    if (isClosing) return;

    setIsClosing(true);
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);

    closeTimeoutRef.current = window.setTimeout(() => {
      setIsModalOpen(false);
      setIsClosing(false);
      closeTimeoutRef.current = null;
    }, 180);
  }, [isClosing]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 40;

    if (diff > minSwipeDistance) {
      nextSlide();
    } else if (diff < -minSwipeDistance) {
      prevSlide();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  useEffect(() => {
    if (total <= 1 || isPaused || isFocusWithin || isModalOpen) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 3800);

    return () => clearInterval(interval);
  }, [total, isPaused, isFocusWithin, isModalOpen, nextSlide]);

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseModal();
      } else if (isClosing) {
        return;
      } else if (e.key === 'ArrowRight') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === 'Tab') {
        const focusableElements = Array.from(
          modalRef.current?.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          ) ?? []
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (!firstElement || !lastElement) return;

        const focusIsOutsideDialog = !modalRef.current?.contains(document.activeElement);
        const shouldWrapBackward = e.shiftKey && document.activeElement === firstElement;
        const shouldWrapForward = !e.shiftKey && document.activeElement === lastElement;

        if (focusIsOutsideDialog || shouldWrapBackward || shouldWrapForward) {
          e.preventDefault();
          (e.shiftKey ? lastElement : firstElement).focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleCloseModal, isClosing, isModalOpen, nextSlide, prevSlide]);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isModalOpen]);

  useEffect(() => {
    if (!isModalOpen) return;

    const trigger = triggerRef.current;
    const frame = window.requestAnimationFrame(() => {
      modalRef.current?.focus({ preventScroll: true });
    });

    return () => {
      window.cancelAnimationFrame(frame);
      trigger?.focus({ preventScroll: true });
    };
  }, [isModalOpen]);

  if (total === 0) return null;

  const activeItem = items[currentIndex] ?? items[0];

  return (
    <>
      <div
        className="group/showcase relative flex w-full min-w-0 touch-pan-y flex-col overflow-hidden rounded-card border border-border-default bg-surface-card shadow-card"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsFocusWithin(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsFocusWithin(false);
          }
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        role="region"
        aria-roledescription="carousel"
        aria-label={t.showcase.carouselAria.replace('{title}', title)}
      >
        {/* Barra Superior estilo janela de navegador */}
        <div className="flex min-w-0 flex-nowrap items-center justify-between gap-2 border-b border-border-default bg-surface-subtle px-3 py-2 sm:px-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <div aria-hidden="true" className="hidden items-center gap-1.5 sm:flex">
              <span className="h-2 w-2 rounded-full bg-border-hover" />
              <span className="h-2 w-2 rounded-full bg-border-hover" />
              <span className="h-2 w-2 rounded-full bg-border-hover" />
            </div>
            <div className="flex min-w-0 items-center gap-2 font-mono text-metadata">
              <span className="hidden shrink-0 uppercase tracking-wider text-text-primary sm:inline">
                {t.showcase.screensLabel}
              </span>
              <span className="hidden text-text-secondary sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="hidden shrink-0 text-text-secondary sm:inline">
                {t.showcase.counter
                  .replace('{current}', String(currentIndex + 1))
                  .replace('{total}', String(total))}
              </span>
              <span className="shrink-0 text-text-secondary sm:hidden" aria-hidden="true">
                {`0${currentIndex + 1} / 0${total}`}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden font-mono text-metadata text-text-secondary sm:inline">
              {extractDomain(demoUrl)}
            </span>
            <button
              ref={triggerRef}
              type="button"
              onClick={handleOpenModal}
              className="group inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-control border border-border-default bg-btn-outline px-2.5 font-mono text-metadata text-btn-outline-fg transition-[background-color,border-color,color,transform] duration-150 hover-lift hover:border-border-hover hover:bg-btn-outline-hover active:scale-[0.97] active:bg-btn-outline-active sm:h-8"
              title={t.showcase.expandTitle}
              aria-label={t.showcase.expandAria}
            >
              <SearchIcon className="h-3.5 w-3.5 text-text-secondary transition-transform duration-150 group-hover:scale-110" />
              <span>{t.showcase.expand}</span>
            </button>
          </div>
        </div>

        {/* Segmentos de telas */}
        {total > 1 && (
          <div className="flex min-w-0 flex-wrap items-center gap-1.5 border-b border-border-default bg-surface-card px-3 py-2 sm:px-4">
            {items.map((item, idx) => {
              const isCurrent = idx === currentIndex;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => goTo(idx)}
                  className={cn(
                    'relative min-h-11 shrink-0 cursor-pointer overflow-hidden rounded-tag border px-2.5 py-1 font-mono text-metadata transition-[background-color,border-color,color,transform] duration-150 hover-lift active:scale-[0.97] sm:min-h-0 sm:h-8',
                    isCurrent
                      ? 'border-accent-border bg-accent-subtle font-medium text-accent-on-subtle hover:border-accent'
                      : 'border-border-default bg-transparent text-text-secondary hover:border-border-hover hover:bg-btn-ghost-hover hover:text-text-primary'
                  )}
                  aria-label={t.showcase.goToScreen.replace('{label}', item.label)}
                  aria-current={isCurrent}
                >
                  <span>{item.label}</span>
                  {isCurrent && (
                    <span
                      key={`${currentIndex}-${slideNonce}`}
                      aria-hidden="true"
                      className={cn(
                        't-autoplay-bar pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-accent',
                        (isPaused || isFocusWithin || isModalOpen) && 't-autoplay-paused'
                      )}
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Frame da imagem */}
        <div className="relative aspect-[1920/909] w-full min-w-0 overflow-hidden bg-surface-subtle">
          {items.map((item, idx) => (
            <div
              key={item.imageUrl}
              className={cn(
                'pointer-events-none absolute inset-0 select-none transition-opacity duration-150 ease-out',
                idx === currentIndex
                  ? cn(
                      'z-10 opacity-100',
                      slideNonce > 0 && (direction === 'next' ? 't-slide-next' : 't-slide-prev')
                    )
                  : 'z-0 opacity-0'
              )}
            >
              {idx <= Math.max(visitedUpTo, currentIndex) && (
                <Image
                  src={item.imageUrl}
                  alt={item.caption}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 900px"
                  className="pointer-events-none select-none object-cover object-top"
                  priority={idx === 0}
                  draggable={false}
                />
              )}
            </div>
          ))}

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prevSlide();
                }}
                className="absolute left-2.5 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-control border border-border-default bg-btn-outline text-btn-outline-fg opacity-85 transition-[background-color,border-color,opacity,transform] duration-150 hover:border-border-hover hover:bg-btn-outline-hover hover:opacity-100 active:bg-btn-outline-active sm:h-8 sm:w-8 sm:opacity-70 sm:group-hover/showcase:opacity-100 focus-visible:opacity-100"
                aria-label={t.showcase.prev}
              >
                <ChevronLeftIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  nextSlide();
                }}
                className="absolute right-2.5 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-control border border-border-default bg-btn-outline text-btn-outline-fg opacity-85 transition-[background-color,border-color,opacity,transform] duration-150 hover:border-border-hover hover:bg-btn-outline-hover hover:opacity-100 active:bg-btn-outline-active sm:h-8 sm:w-8 sm:opacity-70 sm:group-hover/showcase:opacity-100 focus-visible:opacity-100"
                aria-label={t.showcase.next}
              >
                <ChevronRightIcon className="h-4 w-4" />
              </button>
            </>
          )}
        </div>

        {/* Legenda */}
        <div className="flex min-w-0 items-center justify-between gap-2 overflow-hidden border-t border-border-default bg-surface-card px-3 py-2.5 sm:px-4">
          <p
            key={`${currentIndex}-${slideNonce}`}
            className={cn(
              'min-w-0 flex-1 whitespace-normal font-mono text-metadata leading-relaxed text-text-secondary sm:truncate',
              slideNonce > 0 && 't-text'
            )}
            title={`${activeItem.label}: ${activeItem.caption}`}
          >
            <span className="font-medium text-text-primary">{activeItem.label}:</span>{' '}
            {activeItem.caption}
          </p>
        </div>
      </div>

      {/* Lightbox Modal (tokens semânticos funcionais nos dois temas) */}
      {isModalOpen && (
        <div
          ref={modalRef}
          tabIndex={-1}
          data-closing={isClosing ? 'true' : 'false'}
          className="t-modal-overlay fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-overlay p-3 focus:outline-none sm:p-6"
          onClick={handleCloseModal}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          role="dialog"
          aria-modal="true"
          aria-label={t.showcase.modalAria
            .replace('{title}', title)
            .replace('{label}', activeItem.label)}
        >
          <div
            data-closing={isClosing ? 'true' : 'false'}
            className="t-modal-panel mb-3 flex w-full max-w-6xl shrink-0 items-center justify-between gap-3 rounded-card border border-border-default bg-surface-card p-3 text-text-primary shadow-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-heading text-body font-medium text-text-primary">
                  {title}
                </span>
                <span className="text-text-secondary" aria-hidden="true">
                  ·
                </span>
                <span className="rounded-tag border border-accent-border bg-accent-subtle px-2 py-0.5 font-mono text-metadata text-accent-on-subtle">
                  {t.showcase.counter
                    .replace('{current}', String(currentIndex + 1))
                    .replace('{total}', String(total))}{' '}
                  · {activeItem.label}
                </span>
              </div>
              <p
                key={`modal-caption-${currentIndex}-${slideNonce}`}
                className={cn(
                  'mt-1 truncate font-mono text-metadata text-text-secondary',
                  slideNonce > 0 && 't-text'
                )}
              >
                {activeItem.caption}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <span className="hidden font-mono text-metadata text-text-secondary lg:inline">
                {t.showcase.navigateHint}
              </span>
              <a
                href={activeItem.imageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-control border border-border-default bg-btn-outline px-3 font-mono text-metadata text-btn-outline-fg transition-[background-color,border-color,color,transform] duration-150 hover-lift hover:border-border-hover hover:bg-btn-outline-hover active:scale-[0.97] active:bg-btn-outline-active"
                title={t.showcase.viewOriginalTitle}
              >
                <ExternalLinkIcon className="h-3.5 w-3.5 text-accent transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <span className="hidden sm:inline">{t.showcase.viewOriginal}</span>
              </a>
              <button
                type="button"
                onClick={handleCloseModal}
                className="group inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-control border border-border-default bg-btn-outline px-3 font-mono text-metadata text-btn-outline-fg transition-[background-color,border-color,color,transform] duration-150 hover-lift hover:border-border-hover hover:bg-btn-outline-hover active:scale-[0.97] active:bg-btn-outline-active"
                aria-label={t.showcase.closeFullscreen}
              >
                <CloseIcon className="h-3.5 w-3.5 transition-transform duration-150 ease-out group-hover:rotate-90" />
                <span>{t.showcase.close}</span>
              </button>
            </div>
          </div>

          <div
            data-closing={isClosing ? 'true' : 'false'}
            className="t-modal-panel relative flex aspect-[1920/909] w-full max-w-6xl shrink-0 items-center justify-center overflow-hidden rounded-card border border-border-default bg-surface-card shadow-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              key={`modal-img-${currentIndex}-${slideNonce}`}
              className={cn(
                'absolute inset-0',
                slideNonce > 0 && (direction === 'next' ? 't-slide-next' : 't-slide-prev')
              )}
            >
              <Image
                src={activeItem.imageUrl}
                alt={activeItem.caption}
                fill
                unoptimized
                sizes="100vw"
                className="object-cover object-top"
                priority
                decoding="async"
              />
            </div>

            {total > 1 && (
              <button
                type="button"
                onClick={prevSlide}
                className="group absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-control border border-border-default bg-btn-outline text-btn-outline-fg shadow-card transition-[background-color,border-color,transform] duration-150 hover:border-border-hover hover:bg-btn-outline-hover active:scale-[0.97] active:bg-btn-outline-active"
                aria-label={t.showcase.prev}
                title={t.showcase.prev}
              >
                <ChevronLeftIcon className="h-5 w-5 transition-transform duration-150 ease-out group-hover:-translate-x-0.5" />
              </button>
            )}

            {total > 1 && (
              <button
                type="button"
                onClick={nextSlide}
                className="group absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-control border border-border-default bg-btn-outline text-btn-outline-fg shadow-card transition-[background-color,border-color,transform] duration-150 hover:border-border-hover hover:bg-btn-outline-hover active:scale-[0.97] active:bg-btn-outline-active"
                aria-label={t.showcase.next}
                title={t.showcase.next}
              >
                <ChevronRightIcon className="h-5 w-5 transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
