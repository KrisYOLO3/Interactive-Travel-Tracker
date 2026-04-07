import { type ReactNode } from 'react'

type ButtonProps = {
  className: string;
  children?: ReactNode;
  onClick?: ()=> void;
  type?: "button" | "submit";
};


export default function Button({children, className, type, onClick}: ButtonProps) {
  return (
    <button className={className} type={type} onClick={onClick}>
        {children}
    </button>
  )
}
