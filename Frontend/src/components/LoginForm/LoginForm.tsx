import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// import components
import { ErrorModal } from '@/components/ErrorModal/ErrorModal';

// import modules
import { ApiHandler } from '@/services/ApiHandler';
import { ValidateFormData } from '@/utils/ValidateFormData';
import './LoginForm.css';

type TokenResponse = {
  token: string;
}
type BodyObject = {
  email: string;
  password: string;
}

const postLoginOrRegister = async <TData, TBody>(endpoint: string, bodyObject?: TBody): Promise<TData | undefined> => {
  const apiService = ApiHandler.createInstance(endpoint);
  const data = await ApiHandler.request<TData, TBody>(
    apiService,
    'POST',
    bodyObject
  );

  return data;
}


export const LoginForm = () => {
  const [errorModal, setErrorModal] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const navigate = useNavigate();
  
  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    
    const action = (event.nativeEvent.submitter as HTMLButtonElement).value;
    let endpoint: string | undefined;
    if(action === 'login') {
      endpoint = 'http://localhost:3000/login';
    } else if (action === 'register') {
      endpoint = 'http://localhost:3000/register';
    }
    
    const formData = new FormData(event.currentTarget);
    const emailForm = formData.get('email');
    const passwordForm = formData.get('password');

    try {
      if(!endpoint) {
        throw new Error('Invalid action. Must be: "login" or "register"');
      }

      ValidateFormData.validateType(emailForm, 'string');
      ValidateFormData.validateType(passwordForm, 'string');
    
      const data = await postLoginOrRegister<TokenResponse, BodyObject>(
        endpoint,
        {
          email: emailForm as string,
          password: passwordForm as string
        }
      );
    
      if(!data) {
        throw new Error('Failed to obtain data from the API');
      }
    
      localStorage.setItem('token', data.token);
    
      navigate('/dashboard');
    } catch (err) {
      console.error(err);

      setErrorModal(true);
      setErrorMessage((err as Error).message);
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input name='email' type="text" placeholder='Email' required/>
        <input name='password' type="password" placeholder='Password' required/>

        <button value='login'>Login</button>
        <button value='register'>Register</button>
      </form>
      
      {errorModal && (
        <ErrorModal messageError={errorMessage} onClose={() => setErrorModal(false)} />
      )}
    </div>
  );
}