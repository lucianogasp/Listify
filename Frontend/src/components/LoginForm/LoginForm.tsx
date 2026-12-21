import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// import components
import { ErrorModal } from '@/components/ErrorModal/ErrorModal';

// import modules
import { ApiHandler } from '@/services/ApiHandler';
import { HandleFormData } from '@/utils/HandleFormData';
import { handleAction } from '@/utils/handleAction';
import './LoginForm.css';

type TokenResponse = {
  token: string;
}
export type BodyObject = {
  email: string;
  password: string;
}

const postLoginOrRegister = async <TData, TBody>(endpoint: string, bodyObject?: TBody): Promise<TData> => {
  const apiService = ApiHandler.createInstance(endpoint);
  const data = await ApiHandler.request<TData, TBody>(
    apiService,
    'POST',
    bodyObject
  );

  if(!data) {
    throw new Error('Failed to obtain data from the API');
  }

  return data;
}


export const LoginForm = () => {
  const [errorModal, setErrorModal] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const navigate = useNavigate();
  
  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    
    try {
      const action = (event.nativeEvent.submitter as HTMLButtonElement).value;
      const endpoint = handleAction(action);

      const { email, password } = HandleFormData.extractFormData(new FormData(event.currentTarget));
      const data = await postLoginOrRegister<TokenResponse, BodyObject>(
        endpoint,
        {
          email,
          password
        }
      );
        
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