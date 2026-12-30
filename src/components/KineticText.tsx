import React, { useCallback, useEffect, useRef, useState } from 'react';

type KineticTag = 'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'a' | 'button' | 'p';

interface KineticTextProps {
  as?: KineticTag;
  className?: string;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  title?: string;
  ariaLabel?: string;
}

/**
 * Click / tap / focus kinetic typography wrapper.
 * Triggers a crisp spring-like CSS pop + sweeping underline while respecting prefers-reduced-motion.
 */
export function KineticText({
  as = 'span',
  className = '',
  children,
  onClick,
  href,
  target,
  rel,
  type = 'button',
  title,
  ariaLabel,
}: KineticTextProps) {
  const [animating, setAnimating] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const fireKinetic = useCallback(() => {
    setAnimating(false);
    // Force a frame restart so consecutive clicks always replay the pop
    requestAnimationFrame(() => {
      setAnimating(true);
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setAnimating(false);
      }, 440);
    });
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    fireKinetic();
    onClick?.(e);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      fireKinetic();
    }
  };

  const isInteractiveElement = as === 'a' || as === 'button';

  const sharedProps = {
    className: `kinetic-trigger ${className}`,
    'data-kinetic': animating ? 'true' : 'false',
    onClick: handleClick,
    onFocus: fireKinetic,
    onKeyDown: handleKeyDown,
    title,
    'aria-label': ariaLabel,
    ...(isInteractiveElement ? {} : { tabIndex: 0 }),
  };

  if (as === 'a') {
    return (
      <a {...sharedProps} href={href} target={target} rel={rel}>
        {children}
      </a>
    );
  }
  if (as === 'button') {
    return (
      <button {...sharedProps} type={type}>
        {children}
      </button>
    );
  }
  if (as === 'h1') return <h1 {...sharedProps}>{children}</h1>;
  if (as === 'h2') return <h2 {...sharedProps}>{children}</h2>;
  if (as === 'h3') return <h3 {...sharedProps}>{children}</h3>;
  if (as === 'h4') return <h4 {...sharedProps}>{children}</h4>;
  if (as === 'p') return <p {...sharedProps}>{children}</p>;
  return <span {...sharedProps}>{children}</span>;
}
