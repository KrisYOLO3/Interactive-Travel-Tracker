import { type InputHTMLAttributes, forwardRef } from 'react';

// Наследуем все стандартные атрибуты инпута (type, placeholder, value и т.д.)
type CustomInputProps = InputHTMLAttributes<HTMLInputElement> &{
  label?: string
};


const CustomInput = forwardRef<HTMLInputElement, CustomInputProps>(({label, type, id, placeholder, ...field}, ref)=>
  <div>
    {label && (<label htmlFor={id}>{label}</label>)}
    <input type={type}
      id = {id}
      placeholder={placeholder}
      {...field}
      ref={ref}/>
  </div>
)

export default CustomInput
// export default function CustomInput({type, id, placeholder, ...field}:CustomInputProps) {
//   return (
//     <input type={type}
//             id = {id}
//             placeholder={placeholder}
//             {...field}
//     />
//   )
// }
