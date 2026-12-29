import { describe, it, expect } from 'bun:test';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

import { buildProfileSection } from '@p45hicks/cv/sections/profile';

const ada = {
  name: 'Ada Example',
  label: 'Widget Polisher',
  email: 'ada@example.com',
  phone: '555 0100',
  summary: 'Polishes widgets.',
  image: 'https://example.com/ada.png'
};
const forge = { network: 'Forge', url: 'https://example.com/forge/ada' };

describe('profile section', () => {
  it('is identified and titled as Profile, even when the CV is empty', () => {
    expect(buildProfileSection({})).toMatchObject({ id: 'profile', title: 'Profile' });
  });

  it('shows the name and label in the menu', () => {
    render(buildProfileSection({ basics: ada })!.menu);

    expect(screen.getByText(ada.name)).toBeInTheDocument();
    expect(screen.getByText(ada.label)).toBeInTheDocument();
  });

  it('uses general wording in the menu when the CV has no name or label', () => {
    render(buildProfileSection({})!.menu);

    expect(screen.getByText('Basic Info')).toBeInTheDocument();
    expect(screen.getByText('Profile')).toBeInTheDocument();
  });

  it('shows who the person is and how to contact them', () => {
    render(buildProfileSection({ basics: ada })!.content);

    for (const text of [ada.name, ada.label, ada.email, ada.phone, ada.summary]) {
      expect(screen.getByText(text)).toBeInTheDocument();
    }
  });

  it('shows the photo, described by the name', () => {
    render(buildProfileSection({ basics: ada })!.content);

    expect(screen.getByRole('img', { name: ada.name })).toHaveAttribute('src', ada.image);
  });

  it('describes a photo with no name as a profile image', () => {
    render(buildProfileSection({ basics: { image: ada.image } })!.content);

    expect(screen.getByRole('img', { name: 'Profile image' })).toBeInTheDocument();
  });

  it('links to each online profile in a new tab', () => {
    render(buildProfileSection({ basics: { profiles: [forge] } })!.content);

    const link = screen.getByRole('link', { name: forge.network });
    expect(link).toHaveAttribute('href', forge.url);
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('shows a profile that brings its own HTML as that HTML', () => {
    const badge = { ...forge, html: '<span>Ada on Forge</span>' };

    render(buildProfileSection({ basics: { profiles: [badge] } })!.content);

    expect(screen.getByText('Ada on Forge')).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('shows no photo or links when the CV gives none', () => {
    render(buildProfileSection({})!.content);

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });
});
