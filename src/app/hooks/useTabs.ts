'use client';

import { useRef, useState, type KeyboardEvent } from 'react';

export function useTabs<Id extends string>(
  prefix: string,
  items: readonly { id: Id }[],
  initialId: Id
) {
  const [activeId, setActiveId] = useState(initialId);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = items.length - 1;
    const forward = index === last ? 0 : index + 1;
    const backward = index === 0 ? last : index - 1;
    const targets: Partial<Record<string, number>> = {
      ArrowRight: forward,
      ArrowDown: forward,
      ArrowLeft: backward,
      ArrowUp: backward,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActiveId(items[next].id);
    refs.current[next]?.focus();
  }

  function tabProps(id: Id, index: number) {
    return {
      ref: (el: HTMLButtonElement | null) => {
        refs.current[index] = el;
      },
      type: 'button' as const,
      role: 'tab',
      id: `${prefix}-tab-${id}`,
      'aria-selected': id === activeId,
      'aria-controls': `${prefix}-panel-${id}`,
      tabIndex: id === activeId ? 0 : -1,
      onClick: () => setActiveId(id),
      onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => onKeyDown(event, index),
    };
  }

  function panelProps(id: Id) {
    return {
      role: 'tabpanel',
      id: `${prefix}-panel-${id}`,
      'aria-labelledby': `${prefix}-tab-${id}`,
      hidden: id !== activeId,
      tabIndex: 0,
    };
  }

  return { activeId, setActiveId, tabProps, panelProps };
}
