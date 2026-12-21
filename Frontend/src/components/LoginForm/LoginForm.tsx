import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// import components
import { ErrorModal } from '@/components/ErrorModal/ErrorModal';

// import modules
import { ApiHandler } from '@/services/ApiHandler';
import { ApiError } from '@/errors/ApiError';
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

type ErrorInfoObject = {
  titleError: string;
  statusError?: number;
  messageError: string;
  dataError?: object;
}

const postAuthCredentials = async <TData, TBody>(endpoint: string, bodyObject?: TBody): Promise<TData> => {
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
  const [errorInfo, setErrorInfo] = useState<ErrorInfoObject>({ titleError: 'Error', messageError: 'An unknown error occurred.' });
  const navigate = useNavigate();
  
  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    
    try {
      const action = (event.nativeEvent.submitter as HTMLButtonElement).value;
      const endpoint = handleAction(action);

      const { email, password } = HandleFormData.extractFormData(new FormData(event.currentTarget));
      const data = await postAuthCredentials<TokenResponse, BodyObject>(
        endpoint,
        {
          email,
          password
        }
      );
        
      localStorage.setItem('token', data.token);
    
      navigate('/dashboard');
    } catch (err) {
      if(err instanceof ApiError) {
        console.error(err);

        setErrorModal(true);
        setErrorInfo({
          titleError: 'Failed to Fetch API response', 
          statusError: err.status, 
          messageError: err.message, 
          dataError: err.body as object
        });
      } else {
        console.error(err);

        setErrorModal(true);
        setErrorInfo({ 
          titleError: 'Failed to Login or Register', 
          messageError: (err as Error).message 
        });
      }
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input name='email' type="text" placeholder='Email'/>
        <input name='password' type="password" placeholder='Password' required/>

        <button value='login'>Login</button>
        <button value='register'>Register</button>
      </form>
      
      {errorModal && (
        <ErrorModal onClose={() => setErrorModal(false)} titleError={errorInfo.titleError} statusError={errorInfo.statusError} messageError={errorInfo.messageError} dataError={errorInfo.dataError} />
      )}
    </div>
  );
}