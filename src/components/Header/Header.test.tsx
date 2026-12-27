import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { feeds } from '../../feeds';
import { StoreProvider } from '../../store/StoreProvider';
import { Feeds } from '../Feeds/Feeds';
import { Header } from './Header';

describe('header behavior', () => {
  beforeEach(() => {
    localStorage.clear();
    document.title = '';
  });

  afterEach(cleanup);

  test('updates the document title when switching to multi view', () => {
    localStorage.setItem(
      'activeFeedIds',
      `${feeds[0].id}|${feeds[1].id}`,
    );
    localStorage.setItem('viewMode', 'single');
    render(
      <StoreProvider>
        <Header />
      </StoreProvider>,
    );

    expect(document.title).toBe(`${feeds[0].title} | Vest CCTV`);

    fireEvent.click(screen.getByRole('button', { name: 'Bytt til flervisning' }));

    expect(document.title).toBe('Flervisning | Vest CCTV');
    expect(screen.getByRole('heading', {
      name: 'Flervisning (2 kameraer)',
    })).toBeTruthy();
  });

  test('disables the auto-switch control in multi view', () => {
    localStorage.setItem('viewMode', 'multi');
    render(
      <StoreProvider>
        <Header />
      </StoreProvider>,
    );

    expect(screen.getByRole('switch', {
      name: 'Automatisk kamerabytte (kun enkeltvisning)',
    }).hasAttribute('disabled')).toBe(true);
  });

  test('updates the document title when the selected feed changes', () => {
    localStorage.setItem('activeFeedIds', feeds[0].id);
    localStorage.setItem('viewMode', 'single');
    render(
      <StoreProvider>
        <Header />
        <Feeds />
      </StoreProvider>,
    );

    fireEvent.click(screen.getByText('Straume'));

    expect(document.title).toBe('Straume | Vest CCTV');
  });
});
