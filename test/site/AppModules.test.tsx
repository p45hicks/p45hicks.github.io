import { describe, it, expect } from 'bun:test';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import type { ResumeSchema } from '@kurone-kito/jsonresume-types';
import AppModules from '@p45hicks/site';

const name = 'Ada Example';

const cv: ResumeSchema = {
  basics: { name },
  work: [{ name: 'Example Widgets', startDate: '2015-06-15' }]
};

describe('AppModules', () => {
  it('shows the About page for the owner of the given CV', () => {
    render(
      <MemoryRouter initialEntries={['/about']}>
        <AppModules cv={cv} />
      </MemoryRouter>
    )

    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument();
    expect(screen.getByText(`CV content belongs to ${name}.`)).toBeInTheDocument();
  })
})
