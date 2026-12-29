import { describe, it, expect } from 'bun:test';
import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import App, { type AppSection } from '@p45hicks/site/App';

const makeSection = (id: string, title: string): AppSection => ({
  id,
  path: `/${id}`,
  title,
  menu: <span>{title} menu</span>,
  content: <p>{title} content</p>
});

const first = makeSection('first', 'First');
const second = makeSection('second', 'Second');
const sections = [first, second];

describe('App', () => {
  it('renders the section matching the route', () => {
    render(
      <MemoryRouter initialEntries={[second.path]}>
        <App sections={sections} />
      </MemoryRouter>
    )

    expect(screen.getByRole('navigation', { name: /app sections/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: `${second.title} menu` })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: second.title })).toBeInTheDocument();
    expect(screen.getByText(`${second.title} content`)).toBeInTheDocument();
  })

  it('redirects unknown routes to the first section', () => {
    render(
      <MemoryRouter initialEntries={['/does-not-exist']}>
        <App sections={sections} />
      </MemoryRouter>
    )

    expect(screen.getByRole('heading', { name: first.title })).toBeInTheDocument();
    expect(screen.getByText(`${first.title} content`)).toBeInTheDocument();
  })

  it('redirects the root route to the first section', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App sections={sections} />
      </MemoryRouter>
    )

    expect(screen.getByRole('heading', { name: first.title })).toBeInTheDocument();
    expect(screen.getByText(`${first.title} content`)).toBeInTheDocument();
  })

  it('starts with mobile menu collapsed', () => {
    render(
      <MemoryRouter initialEntries={[first.path]}>
        <App sections={sections} />
      </MemoryRouter>
    )

    const trigger = screen.getByRole('button', { expanded: false });
    const items = screen.getByRole('navigation', { name: /app sections/i }).querySelector('#app-mobile-menu-items');

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(items).not.toBeNull();
    expect(items as HTMLElement).toHaveAttribute('data-mobile-state', 'closed');
  })

  it('opens and then closes mobile menu via trigger and selection', () => {
    render(
      <MemoryRouter initialEntries={[first.path]}>
        <App sections={sections} />
      </MemoryRouter>
    )

    const trigger = screen.getByRole('button', { expanded: false });
    const items = screen.getByRole('navigation', { name: /app sections/i }).querySelector('#app-mobile-menu-items') as HTMLElement;

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(items).toHaveAttribute('data-mobile-state', 'open');

    const secondLink = screen.getByRole('link', { name: `${second.title} menu` });
    fireEvent.click(secondLink);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(items).toHaveAttribute('data-mobile-state', 'closed');
  })
})
