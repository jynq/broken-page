import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { maximumShifts, minimumShiftGap } from '../faults/layout-shift/JumpingBanner';
import { App } from './App';

const shop = () => screen.getByRole('region', { name: 'Ceramics shop' });
const press = (name: string) => userEvent.click(screen.getByRole('button', { name }));
const toggle = (name: string) => userEvent.click(screen.getByRole('switch', { name }));
const buyBlueMug = async () => {
  await press('Blue');
  await press('Add to cart: Mug');
};

describe('App', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  it('compares a working and a broken attempt', async () => {
    render(<App />);
    await press('Start');
    await buyBlueMug();
    expect(screen.getByRole('heading', { name: 'Mug bought' })).toHaveFocus();
    await toggle('Pale text');
    await press('Try again');
    await buyBlueMug();
    const results = screen.getByRole('region', { name: 'Your two attempts' });
    expect(within(results).getByRole('heading', { name: 'Pale text' })).toBeVisible();
    expect(within(results).queryByText('No result yet')).not.toBeInTheDocument();
  });

  it('counts a click beside a target only inside the shop', async () => {
    render(<App />);
    await press('Start');
    await userEvent.click(within(shop()).getByRole('heading', { name: 'Bowl' }));
    await userEvent.click(screen.getByRole('heading', { name: 'Break this page' }));
    expect(screen.getByText('Mistakes').nextSibling).toHaveTextContent('1');
  });

  it('keeps the panel reachable when the shop ignores the keyboard', async () => {
    render(<App />);
    await press('Break everything');
    const visited: Element[] = [];
    for (let step = 0; step < 14; step += 1) {
      await userEvent.tab();
      visited.push(document.activeElement!);
    }
    expect(visited.some((element) => shop().contains(element))).toBe(false);
    expect(visited).toContain(screen.getByRole('button', { name: 'Fix everything' }));
  });

  it('restores the shop after fixing everything', async () => {
    render(<App />);
    const initialMarkup = shop().outerHTML;
    await press('Break everything');
    expect(shop().outerHTML).not.toBe(initialMarkup);
    await press('Fix everything');
    expect(shop().outerHTML).toBe(initialMarkup);
  });

  it('shows three nagging windows and counts their action as a mistake', () => {
    vi.useFakeTimers();
    render(<App />);
    fireEvent.click(screen.getByRole('switch', { name: 'Nagging windows' }));
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    act(() => vi.advanceTimersByTime(2000));
    fireEvent.click(screen.getByRole('button', { name: 'Yes, email me' }));
    expect(screen.getByText('Mistakes').nextSibling).toHaveTextContent('1');
    for (let step = 0; step < 3; step += 1) {
      fireEvent.click(screen.getByRole('button', { name: 'Close' }));
      act(() => vi.advanceTimersByTime(2000));
    }
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByText('Mistakes').nextSibling).toHaveTextContent('1');
  });

  it('limits how often and how many times the layout jumps', () => {
    vi.useFakeTimers();
    render(<App />);
    fireEvent.click(screen.getByRole('switch', { name: 'Jumping layout' }));
    const banner = () => screen.queryByText(/Free delivery/);
    const approach = () => fireEvent.pointerOver(screen.getByRole('button', { name: 'Add to cart: Mug' }));
    approach();
    expect(banner()).toBeVisible();
    approach();
    expect(banner()).toBeVisible();
    for (let shift = 1; shift < maximumShifts; shift += 1) {
      act(() => vi.advanceTimersByTime(minimumShiftGap));
      approach();
    }
    expect(banner()).not.toBeInTheDocument();
    act(() => vi.advanceTimersByTime(minimumShiftGap));
    approach();
    expect(banner()).not.toBeInTheDocument();
  });

  it('keeps the address in step with the faults and the language', async () => {
    render(<App />);
    await toggle('Heavy images');
    await press('Polski');
    expect(location.search).toBe('?faults=heavy-images&lang=pl');
    expect(document.title).toBe('Zepsuj tę stronę');
    expect(screen.getByRole('heading', { level: 1, name: 'Kup niebieski kubek' })).toBeVisible();
  });

  it('shows the contact link only when an address is set', async () => {
    vi.stubEnv('VITE_CONTACT_URL', 'https://example.com/contact');
    render(<App />);
    await press('Start');
    await buyBlueMug();
    expect(screen.getByRole('link', { name: 'Fix your page with me' })).toHaveAttribute('href', 'https://example.com/contact');
  });

  it('links the logo to the author page', () => {
    render(<App />);
    const logo = screen.getByRole('link', { name: 'JYN, home page' });
    expect(logo).toHaveTextContent('<JYN/>');
    expect(logo).toHaveAttribute('href', 'https://jyn.com.pl');
  });

  it('moves focus to the shop area after leaving the results', async () => {
    render(<App />);
    await press('Start');
    await buyBlueMug();
    await press('Back to the shop');
    expect(shop()).toBeVisible();
    expect(screen.getByRole('main')).toHaveFocus();
  });

  it('has no detectable accessibility violations when repaired', async () => {
    const { container } = render(<App />);
    const { violations } = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(violations).toEqual([]);
  });
});
