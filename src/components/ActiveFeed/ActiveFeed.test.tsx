import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { feeds } from '../../feeds';
import { StoreProvider } from '../../store/StoreProvider';
import { useStore } from '../../store/useStore';
import { ActiveFeed } from './ActiveFeed';

function ActiveFeedProbe() {
  const { activeFeeds } = useStore();
  return <output aria-label="active feed IDs">{activeFeeds.map((feed) => feed.id).join('|')}</output>;
}

function renderActiveFeeds(activeFeedIds: string[]) {
  localStorage.setItem('activeFeedIds', activeFeedIds.join('|'));
  localStorage.setItem('viewMode', 'multi');

  return render(
    <StoreProvider>
      <ActiveFeed />
      <ActiveFeedProbe />
    </StoreProvider>,
  );
}

describe('active feed behavior', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(cleanup);

  test('removes one feed without changing the other active feeds', () => {
    renderActiveFeeds([feeds[0].id, feeds[1].id]);

    fireEvent.click(screen.getByRole('button', {
      name: `Fjern ${feeds[0].title}`,
    }));

    expect(screen.getByLabelText('active feed IDs').textContent).toBe(
      feeds[1].id,
    );
  });

  test('clears all feeds and preserves the empty selection', () => {
    renderActiveFeeds([feeds[0].id, feeds[1].id]);

    fireEvent.click(screen.getByRole('button', { name: 'Fjern alle' }));

    expect(screen.getByLabelText('active feed IDs').textContent).toBe('');
    expect(screen.getByText('Velg kameraer fra listen')).toBeTruthy();
  });
});
