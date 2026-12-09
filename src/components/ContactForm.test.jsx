import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import ContactForm from './ContactForm';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key) => key }),
}));

function fillForm() {
  [
    ['contact.name', 'Test'],
    ['contact.email', 'test@example.com'],
    ['contact.phone', '123456789'],
    ['contact.company', 'Company'],
    ['contact.message', 'Test message'],
  ].forEach(([placeholder, value]) => {
    fireEvent.change(screen.getByPlaceholderText(placeholder), { target: { value } });
  });
  fireEvent.click(screen.getByText('contact.sendButton'));
}

afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
  delete global.fetch;
});

test('confirms a successful email without waiting for the CRM', async () => {
  let resolveCrm;
  global.fetch = jest.fn((url) => url.includes('/crm/')
    ? new Promise((resolve) => { resolveCrm = resolve; })
    : Promise.resolve({ ok: true }));
  render(<ContactForm />);
  fillForm();

  expect(await screen.findByText('contact.successTitle')).toBeTruthy();
  const [url, options] = global.fetch.mock.calls.find(([target]) => target.includes('/landing-contact'));
  expect(url).toBe('https://unbiax-main-server.onrender.com/api/landing-contact');
  expect(JSON.parse(options.body)).toMatchObject({ email: 'test@example.com', message: 'Test message' });
  await act(async () => resolveCrm({ ok: true }));
});

test('preserves the form and reports an error when the server rejects the request', async () => {
  jest.spyOn(console, 'error').mockImplementation(() => {});
  global.fetch = jest.fn((url) => Promise.resolve(
    url.includes('/landing-contact') ? { ok: false, status: 503 } : { ok: true }
  ));
  render(<ContactForm />);
  fillForm();

  expect((await screen.findByRole('alert')).textContent).toContain('contact.sendError');
  expect(screen.getByPlaceholderText('contact.name').value).toBe('Test');
  expect(screen.getByText('contact.sendButton').closest('button').disabled).toBe(false);
  expect(screen.queryByText('contact.successTitle')).toBeNull();
});

test('stops waiting for an unresponsive server', async () => {
  jest.useFakeTimers();
  jest.spyOn(console, 'error').mockImplementation(() => {});
  global.fetch = jest.fn((url, options) => {
    if (url.includes('/crm/')) return Promise.resolve({ ok: true });
    return new Promise((resolve, reject) => {
      options.signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
    });
  });
  render(<ContactForm />);
  fillForm();

  expect(screen.getByText('contact.sending')).toBeTruthy();
  await act(async () => { jest.advanceTimersByTime(30000); });
  expect(screen.getByRole('alert').textContent).toContain('contact.sendError');
  expect(screen.getByPlaceholderText('contact.message').value).toBe('Test message');
  expect(screen.getByText('contact.sendButton').closest('button').disabled).toBe(false);
});
