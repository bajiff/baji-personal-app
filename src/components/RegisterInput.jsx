import React from 'react';
import { useInput } from '../hooks';

const RegisterInput = ({ register }) => {
  const [name, onNameChange] = useInput('');
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const [passwordVerify, onPasswordVerify ] = useInput('');

  const onSubmitHandler = (event) => {
    event.preventDefault();
    if (password != passwordVerify) {
      return false;
    };
    
    register({ name, email, password });
  };

  return (
    <form className="input-register" onSubmit={onSubmitHandler}>
      
      <label htmlFor="name">Nama</label>
      <input 
        type="text" 
        id="name" 
        value={name} 
        onChange={onNameChange} 
        required 
        autoFocus
      />

      <label htmlFor="email">Email</label>
      <input 
        type="email" 
        id="email" 
        value={email} 
        onChange={onEmailChange} 
        required 
      />
      
      <label htmlFor="password">Password</label>
      <input 
        type="password" 
        id="password" 
        value={password} 
        onChange={onPasswordChange} 
        required 
      />
      
      
      <label htmlFor="password-verify">Verify Password</label>
      <input 
        type="password" 
        id="password-verify" 
        value={passwordVerify} 
        onChange={onPasswordVerify} 
        required 
      />

      <button type="submit">Register</button>
    </form>
  );
}

export default RegisterInput;