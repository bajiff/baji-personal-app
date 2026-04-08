// ? src/pages/LoginPage
import React from 'react';
import { Link } from 'react-router-dom';
import { LoginInput } from '../components';
import { login } from '../utils/network-data';

const LoginPage = ({ loginSuccess }) => {
  const onLogin = async ({ email, password }) => {
    const response = await login({email, password});

    if (response.error === false) {
      loginSuccess(response.data);
    };
  };

  return (
    <section className='login-page'>
      <h2>Yuk, login untuk menggunakan aplikasi.</h2>
      
      <LoginInput login={onLogin} />
      
      <p>Belum punya akun? <Link style={{textDecoration: 'underline'}} to="/register">Daftar di sini.</Link></p>
    </section>
  );
}

export default LoginPage;