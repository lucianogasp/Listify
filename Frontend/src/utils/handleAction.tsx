export const handleAction = (action: string): string => {
  let endpoint: string | undefined;

  if(action === 'login') {
    endpoint = 'http://localhost:3000/login';
  } else if (action === 'register') {
    endpoint = 'http://localhost:3000/register';
  }

  if(!endpoint) throw new Error('Invalid action. Must be: "login" or "register"');

  return endpoint as string;
}