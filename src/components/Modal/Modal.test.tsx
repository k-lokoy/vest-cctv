import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { Modal } from './Modal';

describe('Modal behavior', () => {
  afterEach(cleanup);

  test('opens on request and closes when Escape is pressed', () => {
    render(
      <Modal
        title="About"
        trigger={<span>Info</span>}
        triggerLabel="Open about dialog"
      >
        <p>Application information</p>
      </Modal>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Open about dialog' }));
    expect(screen.getByRole('dialog', { name: 'About' })).toBeTruthy();

    fireEvent.keyDown(window, { key: 'Escape' });

    expect(screen.queryByRole('dialog')).toBeNull();
  });

  test('closes when the dialog close button is clicked', () => {
    render(
      <Modal
        title="About"
        trigger={<span>Info</span>}
        triggerLabel="Open about dialog"
      >
        <p>Application information</p>
      </Modal>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Open about dialog' }));
    fireEvent.click(screen.getByRole('button', { name: 'Lukk' }));

    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
