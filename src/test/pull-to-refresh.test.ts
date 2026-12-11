import { fireEvent, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { usePullToRefresh } from '@/hooks/usePullToRefresh';

afterEach(() => document.querySelector('[data-admin-scroll]')?.remove());

describe('pull-to-refresh no conteúdo administrativo', () => {
  function mount() {
    const main = document.createElement('main');
    main.setAttribute('data-admin-scroll', '');
    document.body.appendChild(main);
    const onRefresh = vi.fn(async () => {});
    renderHook(() => usePullToRefresh(onRefresh, { scrollContainer: '[data-admin-scroll]' }));
    return { main, onRefresh };
  }

  function pull(element: HTMLElement) {
    fireEvent.touchStart(element, { touches: [{ clientY: 100 }] });
    fireEvent.touchMove(element, { touches: [{ clientY: 300 }] });
    fireEvent.touchEnd(element);
  }

  it('não atualiza se o gesto começa com o conteúdo rolado', () => {
    const { main, onRefresh } = mount();
    main.scrollTop = 100;
    pull(main);
    expect(onRefresh).not.toHaveBeenCalled();
  });

  it('não atualiza com um gesto que começa fora do conteúdo', () => {
    const { onRefresh } = mount();
    pull(document.body);
    expect(onRefresh).not.toHaveBeenCalled();
  });

  it('atualiza se o gesto começa no topo do conteúdo', async () => {
    const { main, onRefresh } = mount();
    pull(main);
    await waitFor(() => expect(onRefresh).toHaveBeenCalledTimes(1));
  });
});
