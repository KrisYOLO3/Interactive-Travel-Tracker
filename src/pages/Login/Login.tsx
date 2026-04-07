import style from '../Login/Login.module.css'
import {useForm, useWatch, type SubmitHandler} from 'react-hook-form'
import CustomInput from '../../components/CustomInput'
import { useNavigate} from 'react-router-dom'


export default function Login() {

  const navigate = useNavigate();

  type LoginForm = {
    email : string,
    password: string,
  }

  const submit : SubmitHandler<LoginForm> = (data)=>{
    console.log(data);
    navigate('/app-page')
  }


  const {register, handleSubmit, control, formState:{ errors}} = useForm<LoginForm>({
    mode: 'onChange',
    criteriaMode: 'all',
  });

// email


  const email = useWatch({ control, name: 'email', defaultValue: '' });

  const emailValidationRules = {
    required: 'This field is required',
    pattern:{
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Invalid email'
    }
  }

  // password

  const password = useWatch({ control, name: 'password', defaultValue: '' });
  const passwordValidationRules = {
    required: 'Password is required',
    validate: {
      length: (v: string) => v.length >= 8 || 'At least 8 characters',
      lowercase: (v: string) => /[a-z]/.test(v) || 'Must include lowercase letter',
      uppercase: (v: string) => /[A-Z]/.test(v) || 'Must include uppercase letter',
      number: (v: string) => /\d/.test(v) || 'Must include number',
      special: (v: string) => /[^\w\s]/.test(v) || 'Must include special character',
    },
  };

  return (
    <div className = {style.login}>
      <form className={style.form} onSubmit = {handleSubmit(submit)}>
        <div>
          <CustomInput type='email'
                        label = 'Email address'
                        id='email' 
                        placeholder='Enter email' 
                        className={style.loginInput}
                        {...register('email', emailValidationRules)}/>
                        {errors.email && <p className={style.error}>{errors.email.message}</p>}
                        {email && !errors.email && <p className = {style.valid}>Email looks good</p>}
        </div>
        <div>
          <CustomInput type='password' 
                      label= 'Password'
                      id='password' 
                      placeholder='Enter password' 
                      className={style.loginInput}
                      {...register('password',passwordValidationRules )}/>
                      {errors.password && <p className={style.error}>{errors.password.message}</p>}
                      {password && !errors.password && <p className = {style.valid}>Password is valid</p>}
        </div>
        <button className = {`btn ${style.btnSubmit}`}>LOGIN</button>
      </form>
    </div>
  )
}

