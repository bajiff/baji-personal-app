// ? src/pages/RegisterPage.jsx
import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { RegisterInput } from '../components';
import { register } from '../utils/network-data';

const RegisterPage = () => {
  const navigate = useNavigate();

  const onRegisterHandler = async (user) => {
    
    const { error } = await register(user);

    if (!error) {
      navigate('/');
    };
  };

  return (
    <section className='register-page'>
      <h2>Isi form untuk mendaftar akun baru.</h2>
      
      <RegisterInput register={onRegisterHandler} />
      
      <p>Sudah punya akun? <Link style={{textDecoration: 'underline'}} to="/">Login di sini.</Link></p>
    </section>
  );
};

export default RegisterPage;