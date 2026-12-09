import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import ContactForm from './ContactForm';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key) => key }),
}));

afterEach(() => {
  jest.restoreAllMocks();
  delete global.fetch;
});

test('opens a prepared email, preserves the form, and does not claim delivery', async () => {
  const click = jest.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
  global.fetch = jest.fn().mockResolvedValue({ ok: true });
  render(<ContactForm />);
  [
    ['contact.name', 'Camila & Co'],
    ['contact.email', 'test@example.com'],
    ['contact.phone', '123456789'],
    ['contact.company', 'Company'],
    ['contact.industry', 'Technology'],
    ['contact.message', 'Test & more\nSecond line'],
  ].forEach(([placeholder, value]) => {
    fireEvent.change(screen.getByPlaceholderText(placeholder), { target: { value } });
  });
  fireEvent.click(screen.getByText('contact.openMail'));

  expect(click).toHaveBeenCalledTimes(1);
  const link = screen.getByText('contact.mailtoRetry').getAttribute('href');
  expect(link.startsWith('mailto:hello@unbiax.com?')).toBe(true);
  const params = new URLSearchParams(link.split('?')[1]);
  expect(params.get('subject')).toBe('Nueva Solicitud de Contacto - Eticpro');
  expect(params.get('body')).toContain('Nombre: Camila & Co');
  expect(params.get('body')).toContain('Mensaje: Test & more\nSecond line');
  expect(params.get('body')).toContain('Industria: Technology');
  expect(screen.getByRole('status').textContent).toContain('contact.mailtoReady');
  expect(screen.getByPlaceholderText('contact.message').value).toBe('Test & more\nSecond line');
  expect(screen.queryByText('contact.successTitle')).toBeNull();
  await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(1));

  fireEvent.change(screen.getByPlaceholderText('contact.message'), { target: { value: 'Updated' } });
  expect(screen.queryByText('contact.mailtoRetry')).toBeNull();
});
