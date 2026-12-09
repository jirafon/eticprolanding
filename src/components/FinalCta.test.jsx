import React from 'react';
import { render, screen } from '@testing-library/react';
import FinalCta from './FinalCta';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key) => key }),
}));

test('shows direct email contact instead of the form', () => {
  const { container } = render(<FinalCta />);
  expect(screen.getByRole('link', { name: 'hello@unbiax.com' }).getAttribute('href'))
    .toBe('mailto:hello@unbiax.com');
  expect(container.querySelector('form')).toBeNull();
  expect(screen.getByRole('link', { name: 'finalCta.whatsapp' })).toBeTruthy();
});
