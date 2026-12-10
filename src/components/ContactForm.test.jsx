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

test.each([true, 'true'])('submits the same FormSubmit AJAX contract as Unbiax, success=%p', async (success) => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ success, message: 'The form was submitted successfully.' }) });
  render(<ContactForm />);
  fillForm();
  expect(await screen.findByText('contact.successTitle')).toBeTruthy();
  expect(global.fetch).toHaveBeenCalledTimes(1);
  const [url, options] = global.fetch.mock.calls[0];
  expect(url).toBe('https://formsubmit.co/ajax/hello@unbiax.com');
  expect(options.method).toBe('POST');
  expect(options.headers.Accept).toBe('application/json');
  expect(JSON.parse(options.body)).toEqual({
    name: 'Test', email: 'test@example.com', _replyto: 'test@example.com',
    _subject: 'Eticpro · Nueva consulta comercial', _template: 'table', _captcha: 'false', _honey: '',
    Nombre: 'Test', Correo: 'test@example.com', Teléfono: '123456789', Empresa: 'Company',
    Industria: 'Minería', Mensaje: 'Test message', Origen: 'Eticpro.com', Idioma: 'es',
  });
  expect(options.headers.Authorization).toBeUndefined();
  fireEvent.click(screen.getByText('contact.sendAnother'));
  expect(screen.getByPlaceholderText('contact.name').value).toBe('');
});

test.each([false, 'false', true])('reports mailbox activation separately and preserves data (%p)', async (success) => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ success, message: 'Please activate your form.' }) });
  render(<ContactForm />);
  fillForm();
  expect((await screen.findByRole('alert')).textContent).toContain('contact.activationRequired');
  expect(screen.getByPlaceholderText('contact.email').value).toBe('test@example.com');
  expect(screen.queryByText('contact.successTitle')).toBeNull();
});

test.each([{ ok: false, status: 503, json: async () => ({ success: 'false' }) }, { ok: true, json: async () => ({ success: false }) }, { ok: true, json: async () => { throw Error('not JSON'); } }])('keeps data for failure or non-JSON responses', async (response) => {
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
