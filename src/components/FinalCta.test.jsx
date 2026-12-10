import React from 'react';
import { render, screen } from '@testing-library/react';
import FinalCta from './FinalCta';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key) => key }),
}));

test('shows the contact form and direct contact alternatives', () => {
  const { container } = render(<FinalCta />);
  expect(container.querySelector('form')).not.toBeNull();
  expect(screen.getByRole('button', { name: 'contact.sendButton' })).toBeTruthy();
  expect(screen.getByRole('link', { name: 'hello@eticpro.com' }).getAttribute('href'))
    .toBe('mailto:hello@eticpro.com');
  expect(screen.getByRole('link', { name: 'finalCta.whatsapp' })).toBeTruthy();
});
