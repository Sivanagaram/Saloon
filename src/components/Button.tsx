import type { AnchorHTMLAttributes, ReactNode } from 'react';
import './Button.css';

type Variant = 'gold' | 'outline' | 'whatsapp' | 'dark';

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: Variant;
  icon?: ReactNode;
  size?: 'md' | 'sm';
  external?: boolean;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = 'gold',
  icon,
  size = 'md',
  external = false,
  className = '',
  children,
  ...rest
}: ButtonLinkProps) {
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <a href={href} className={`btn btn--${variant} btn--${size} ${className}`.trim()} {...externalProps} {...rest}>
      {icon && <span className="btn__icon">{icon}</span>}
      <span>{children}</span>
    </a>
  );
}
