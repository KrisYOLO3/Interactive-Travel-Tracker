import {NavLink} from 'react-router-dom';
import { type ReactNode } from 'react';

type ButtonProps = {
  to: string,
  children: ReactNode,
  className?: string
}

export default function Button({className, children, to}: ButtonProps) {
  return (
    <NavLink className={className} to={to}>{children}</NavLink>
  )
}
