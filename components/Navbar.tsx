'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { content } from '@/data/content';
import { ThemeSwitcher } from './ThemeSwitcher';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { navigation } = content;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/#')) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[var(--bg-card)]/95 backdrop-blur-md border-b border-[var(--border-subtle)] shadow-sm'
          : 'bg-[var(--bg-canvas)]/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-3 group rounded-lg p-1 shrink-0"
          >
            <div className="w-9 h-9 rounded-lg bg-[var(--accent)] flex items-center justify-center font-bold text-[var(--on-accent)] text-sm shadow-sm">
              {navigation.brandInitials}
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[var(--text-primary)] text-sm tracking-tight group-hover:text-[var(--accent-text)] transition-colors">
                {navigation.brandName}
              </span>
              <span className="text-[11px] text-[var(--text-muted)] font-mono">
                {navigation.brandSubtitle}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {navigation.links.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-label={link.label === 'Services' ? 'Services: Roles I can fill' : link.label}
                  className={`text-xs xl:text-sm font-semibold px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                    active
                      ? 'text-[var(--accent-text)] bg-[var(--accent-soft)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--accent-text)] hover:bg-[var(--accent-soft)]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Theme Switcher + Primary Action */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <ThemeSwitcher />
            <Link
              href={navigation.cta.href}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--on-accent)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] shadow-sm px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>{navigation.cta.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="flex lg:hidden items-center gap-2">
            <div className="sm:hidden">
              <ThemeSwitcher />
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] border border-[var(--border-ui)]"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 pt-3 pb-6 space-y-2 shadow-xl">
          {navigation.links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block text-sm font-semibold px-3 py-2 rounded-md transition-colors ${
                  active
                    ? 'text-[var(--accent-text)] bg-[var(--accent-soft)]'
                    : 'text-[var(--text-primary)] hover:text-[var(--accent-text)] hover:bg-[var(--accent-soft)]'
                }`}
              >
                {link.label === 'Services' ? 'Services (Roles I can fill)' : link.label}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-[var(--border-subtle)]">
            <Link
              href={navigation.cta.href}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 text-xs font-semibold text-[var(--on-accent)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] py-2.5 rounded-lg"
            >
              <span>{navigation.cta.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
