import React from 'react';
import { useInput } from '../hooks';

function LoginInput({ login }) {
  // Kita pesan 2 buah paket input dari pabrik!
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');

  const onSubmitHandler = (e) => {
    e.preventDefault(); 
    
    login({ email, password});
  };

  return (
    <form onSubmit={onSubmitHandler} className="input-login">
      <input 
        type="email" 
        placeholder="Email" 
        value={email} 
        onChange={onEmailChange} 
        required autoFocus
      />

      <input 
        type="password" 
        placeholder="Password" 
        value={password} 
        onChange={onPasswordChange} 
        required 
      />

      <button type="submit">Login</button>
    </form>
  );
}

export default LoginInput;