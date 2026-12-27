import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { feeds } from '../../feeds';
import { StoreProvider } from '../../store/StoreProvider';
import { useStore } from '../../store/useStore';
import { Feeds } from './Feeds';

function StoreProbe() {
  const { activeFeeds } = useStore();
  return <output aria-label="active feed IDs">{activeFeeds.map((feed) => feed.id).join('|')}</output>;
}

function renderFeedList(
  activeFeedIds = [feeds[0].id],
  mode: 'single' | 'multi' = 'single',
) {
  localStorage.setItem('activeFeedIds', activeFeedIds.join('|'));
  localStorage.setItem('viewMode', mode);

  return render(
    <StoreProvider>
      <Feeds />
      <StoreProbe />
    </StoreProvider>,
  );
}

describe('feed list behavior', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(cleanup);

  test('filters feeds by a trimmed, case-insensitive search', () => {
    renderFeedList();

    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: '  MÅLØYBRUA  ' },
    });

    expect(screen.getByText('Måløybrua')).toBeTruthy();
    expect(screen.queryByText('Straume')).toBeNull();
  });

  test('groups feeds by the selected municipality', () => {
    renderFeedList();

    fireEvent.change(screen.getByRole('combobox'), {
      target: { value: 'kommune' },
    });

    expect(screen.getByRole('button', { name: 'Askøy' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Bergen' })).toBeTruthy();
  });

  test('groups feeds by source', () => {
    renderFeedList();

    fireEvent.change(screen.getByRole('combobox'), {
      target: { value: 'kilde' },
    });

    expect(screen.getByRole('button', { name: 'Bergens Tidende' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Statens vegvesen' })).toBeTruthy();
  });

  test('groups feeds by type', () => {
    renderFeedList();

    fireEvent.change(screen.getByRole('combobox'), {
      target: { value: 'type' },
    });

    expect(screen.getByRole('button', { name: 'Bro' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Vei' })).toBeTruthy();
  });

  test('filters feeds by source name', () => {
    renderFeedList();

    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'Bergens Tidende' },
    });

    expect(screen.getByText('Nygårdstangen')).toBeTruthy();
    expect(screen.queryByText('Straume')).toBeNull();
  });

  test('selects a feed in single view', () => {
    renderFeedList();
    const selectedFeed = feeds.find((feed) => feed.id === 'straume')!;

    fireEvent.click(screen.getByText(selectedFeed.title));

    expect(screen.getByLabelText('active feed IDs').textContent).toBe(
      selectedFeed.id,
    );
  });

  test('adds and removes feeds in multi view', () => {
    renderFeedList([feeds[0].id], 'multi');
    const secondFeed = feeds[1];
    const secondFeedCheckbox = screen.getByLabelText(
      `Vis ${secondFeed.title} i flerkameravisning`,
    );

    fireEvent.click(secondFeedCheckbox);

    expect(screen.getByLabelText('active feed IDs').textContent).toBe(
      `${feeds[0].id}|${secondFeed.id}`,
    );

    fireEvent.click(secondFeedCheckbox);

    expect(screen.getByLabelText('active feed IDs').textContent).toBe(
      feeds[0].id,
    );
  });

  test('moves the active feed to the next result with Ctrl+ArrowDown', () => {
    const alphabetizedFeeds = [...feeds].sort((first, second) =>
      first.title.localeCompare(second.title, 'nb'),
    );
    renderFeedList([alphabetizedFeeds[0].id]);

    fireEvent.keyDown(window, { key: 'ArrowDown', ctrlKey: true });

    expect(screen.getByLabelText('active feed IDs').textContent).toBe(
      alphabetizedFeeds[1].id,
    );
  });

  test('wraps keyboard navigation in both directions', () => {
    const alphabetizedFeeds = [...feeds].sort((first, second) =>
      first.title.localeCompare(second.title, 'nb'),
    );
    const lastFeed = alphabetizedFeeds.at(-1)!;
    renderFeedList([lastFeed.id]);

    fireEvent.keyDown(window, { key: 'ArrowDown', ctrlKey: true });
    expect(screen.getByLabelText('active feed IDs').textContent).toBe(
      alphabetizedFeeds[0].id,
    );

    fireEvent.keyDown(window, { key: 'ArrowUp', ctrlKey: true });
    expect(screen.getByLabelText('active feed IDs').textContent).toBe(
      lastFeed.id,
    );
  });

  test('moves a multi-feed selection by its current size', () => {
    const alphabetizedFeeds = [...feeds].sort((first, second) =>
      first.title.localeCompare(second.title, 'nb'),
    );
    renderFeedList(
      [alphabetizedFeeds[0].id, alphabetizedFeeds[1].id],
      'multi',
    );

    fireEvent.keyDown(window, { key: 'ArrowDown', ctrlKey: true });

    expect(screen.getByLabelText('active feed IDs').textContent).toBe(
      `${alphabetizedFeeds[2].id}|${alphabetizedFeeds[3].id}`,
    );
  });

  test('navigates within filtered results when the active feed is not a match', () => {
    renderFeedList();

    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'Måløybrua' },
    });
    fireEvent.keyDown(window, { key: 'ArrowDown', ctrlKey: true });

    expect(screen.getByLabelText('active feed IDs').textContent).toBe(
      'maloybrua',
    );
  });

  test('does not change the active feed without Ctrl+Arrow navigation', () => {
    const activeFeedId = feeds[0].id;
    renderFeedList([activeFeedId]);

    fireEvent.keyDown(window, { key: 'ArrowDown' });

    expect(screen.getByLabelText('active feed IDs').textContent).toBe(
      activeFeedId,
    );
  });

  test('does not change the active feed while typing in the search field', () => {
    const activeFeedId = feeds[0].id;
    renderFeedList([activeFeedId]);

    fireEvent.keyDown(screen.getByRole('searchbox'), {
      key: 'ArrowDown',
      ctrlKey: true,
    });

    expect(screen.getByLabelText('active feed IDs').textContent).toBe(
      activeFeedId,
    );
  });
});
