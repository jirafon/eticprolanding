import React, { useState } from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import ReadinessQuizModal from './ReadinessQuizModal';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key) => key }),
}));

function TestQuiz() {
  const [isOpen, setIsOpen] = useState(true);
  return <ReadinessQuizModal isOpen={isOpen} onClose={() => setIsOpen(false)} onReopen={() => setIsOpen(true)} />;
}

function completeQuiz() {
  ['name', 'role', 'company', 'email', 'phone'].forEach((field) => {
    fireEvent.change(screen.getByPlaceholderText(`readinessQuiz.form.${field}Placeholder`), {
      target: { value: field === 'email' ? 'test@example.com' : 'Test' },
    });
  });
  fireEvent.click(screen.getByText('readinessQuiz.actions.start'));
  for (let i = 0; i < 5; i += 1) {
    fireEvent.click(screen.getByText(i < 2 ? '✓ readinessQuiz.answers.yes' : '1'));
    fireEvent.click(screen.getByText(i === 4 ? 'readinessQuiz.actions.viewResults' : 'readinessQuiz.actions.next'));
  }
}

afterEach(() => {
  jest.restoreAllMocks();
  delete global.fetch;
});

test('closes immediately and confirms only after a successful response', async () => {
  let resolveRequest;
  global.fetch = jest.fn(() => new Promise((resolve) => { resolveRequest = resolve; }));
  render(<TestQuiz />);
  completeQuiz();
  fireEvent.click(screen.getByText('readinessQuiz.actions.contactMe'));

  expect(screen.queryByText('readinessQuiz.actions.contactMe')).toBeNull();
  expect(screen.getByRole('status').textContent).toBe('readinessQuiz.notice.pending');
  resolveRequest({ ok: true });
  expect(await screen.findByText('readinessQuiz.notice.sent')).toBeTruthy();
});

test('shows an error and preserves the quiz for retry on an HTTP failure', async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 500 });
  jest.spyOn(console, 'error').mockImplementation(() => {});
  render(<TestQuiz />);
  completeQuiz();
  fireEvent.click(screen.getByText('readinessQuiz.actions.contactMe'));

  await screen.findByText('readinessQuiz.notice.error');
  fireEvent.click(screen.getByText('readinessQuiz.notice.retry'));
  expect(screen.getByText('readinessQuiz.actions.contactMe')).toBeTruthy();
  expect(screen.getByText('/ 65 readinessQuiz.results.pointsSuffix')).toBeTruthy();
  await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(1));
});
