import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import ContactForm from './ContactForm';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key) => key, i18n: { language: 'es' } }),
}));

function fillForm({ submit = true } = {}) {
  [
    ['contact.name', 'Test'],
    ['contact.email', 'test@example.com'],
    ['contact.phone', '123456789'],
    ['contact.company', 'Company'],
    ['contact.industry', 'Minería'],
    ['contact.message', 'Test message'],
  ].forEach(([placeholder, value]) => fireEvent.change(screen.getByPlaceholderText(placeholder), { target: { value } }));
  if (submit) fireEvent.click(screen.getByText('contact.sendButton'));
}

afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
  delete global.fetch;
});

test.each([true, 'true'])('submits contact form to Eticpro server, success=%p', async (success) => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true, message: 'The form was submitted successfully.' }) });
  render(<ContactForm />);
  fillForm();
  expect(await screen.findByText('contact.successTitle')).toBeTruthy();
  expect(global.fetch).toHaveBeenCalledTimes(1);
  const [url, options] = global.fetch.mock.calls[0];
  expect(url).toBe('https://smartrisk-server.onrender.com/utils/emailcontacto');
  expect(options.method).toBe('POST');
  expect(options.headers.Accept).toBe('application/json');
  expect(JSON.parse(options.body)).toEqual({
    name: 'Test', email: 'test@example.com', phone: '123456789', company: 'Company',
    industry: 'Minería', message: 'Test message',
  });
  expect(options.headers.Authorization).toBeUndefined();
  fireEvent.click(screen.getByText('contact.sendAnother'));
  expect(screen.getByPlaceholderText('contact.name').value).toBe('');
});

test.each([false, 'false'])('reports error for failed requests', async (success) => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: false, message: 'Error processing request.' }) });
  render(<ContactForm />);
  fillForm();
  expect((await screen.findByRole('alert')).textContent).toContain('contact.sendError');
  expect(screen.getByPlaceholderText('contact.email').value).toBe('test@example.com');
  expect(screen.queryByText('contact.successTitle')).toBeNull();
});

test.each([{ ok: false, status: 503, json: async () => ({ ok: false }) }, { ok: true, json: async () => ({ ok: false }) }, { ok: true, json: async () => { throw Error('not JSON'); } }])('keeps data for failure or non-JSON responses', async (response) => {
  global.fetch = jest.fn().mockResolvedValue(response);
  render(<ContactForm />);
  fillForm();
  expect((await screen.findByRole('alert')).textContent).toContain('contact.sendError');
  expect(screen.getByPlaceholderText('contact.name').value).toBe('Test');
  expect(screen.queryByText('contact.successTitle')).toBeNull();
});

test('does not submit a filled honeypot', () => {
  global.fetch = jest.fn();
  const { container } = render(<ContactForm />);
  fillForm({ submit: false });
  fireEvent.change(container.querySelector('[name="_honey"]'), { target: { value: 'bot' } });
  fireEvent.click(screen.getByText('contact.sendButton'));
  expect(global.fetch).not.toHaveBeenCalled();
});

test('timeout releases submit button and preserves data', async () => {
  jest.useFakeTimers();
  global.fetch = jest.fn((url, options) => new Promise((resolve, reject) => {
    options.signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
  }));
  render(<ContactForm />);
  fillForm();
  expect(screen.getByText('contact.sending').closest('button').disabled).toBe(true);
  await act(async () => { jest.advanceTimersByTime(30000); });
  expect(screen.getByRole('alert').textContent).toContain('contact.sendError');
  expect(screen.getByPlaceholderText('contact.message').value).toBe('Test message');
  expect(screen.getByText('contact.sendButton').closest('button').disabled).toBe(false);
});
