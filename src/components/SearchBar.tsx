import React, { useState, useEffect, useRef, useCallback } from 'react';
import { IconSearch, IconX } from './Icons';
import styles from './SearchBar.module.css';

const WORDS = [
  'Batom',
  'Acessórios',
  'Chapinha',
  'Brincos',
  'Esmaltes',
  'Creme para pele',
  'Joias',
  'Produtos para cabelo',
];

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  const [focused, setFocused] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (reducedMotion || focused || value.length > 0) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    const word = WORDS[wordIndex];

    intervalRef.current = setInterval(() => {
      setCharIndex(prev => {
        if (!deleting) {
          if (prev < word.length) return prev + 1;
          setTimeout(() => setDeleting(true), 1500);
          return prev;
        }
        if (prev > 0) return prev - 1;
        setDeleting(false);
        setWordIndex(wi => (wi + 1) % WORDS.length);
        return 0;
      });
    }, deleting ? 40 : 80);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [focused, value, wordIndex, charIndex, deleting, reducedMotion]);

  const displayPlaceholder = reducedMotion
    ? 'Busque produtos na Decus'
    : focused || value.length > 0
      ? ''
      : `Busque por ${WORDS[wordIndex].slice(0, charIndex)}`;

  const showCursor = !reducedMotion && !focused && value.length === 0;

  const handleClear = useCallback(() => {
    onChange('');
    inputRef.current?.focus();
  }, [onChange]);

  return (
    <div className={`${styles.wrapper} ${focused ? styles.focused : ''}`}>
      <IconSearch size={18} className={styles.searchIcon} />
      <input
        ref={inputRef}
        data-search-input
        type="text"
        className={styles.input}
        value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        aria-label="Buscar produtos"
        autoComplete="off"
      />
      {value.length === 0 && !focused && (
        <span className={styles.placeholder} aria-hidden="true">
          {displayPlaceholder}
          {showCursor && <span className={styles.cursor}>|</span>}
        </span>
      )}
      {value.length > 0 && (
        <button
          type="button"
          className={styles.clearBtn}
          onClick={handleClear}
          aria-label="Limpar pesquisa"
        >
          <IconX size={16} />
        </button>
      )}
    </div>
  );
};
