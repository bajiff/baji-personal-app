// ? src/App.jsx
import React, { useState, useEffect } from 'react';
import { getUserLogged, putAccessToken} from './utils/network-data'; 
import { Routes, Route, useNavigate  } from 'react-router-dom';

import { ToggleTheme } from './components';
import { ThemeContext } from './contexts';
import { DetailPage, HomePage, LoginPage, NotFoundPage, RegisterPage } from './pages';

const App = () => {
  const [authedUser, setAuthedUser] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const navigate = useNavigate();

  const toggleTheme = () => {
    setTheme((prevTheme) => {
      const newTheme = prevTheme === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', newTheme);
      return newTheme;
    });
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await getUserLogged();
      
      if (data) {
        setAuthedUser(data);
      };
      
      setInitializing(false);
    };

    fetchUser();
  }, []);

  const onLoginSuccess = async ({ accessToken }) => {
    putAccessToken(accessToken);
    const { data } = await getUserLogged();

    setAuthedUser(data);
  };

  const onLogout = () => {
    putAccessToken('');
    setAuthedUser(null);
    navigate('/');
  };

  if (initializing) {
    return null;
  };

  if (authedUser === null) {
    return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="app-container">
        <header>
          <h1>Baji Aplikasi Catatan</h1>
          <ToggleTheme />
        </header>
        <main>
          <Routes>
            <Route path='/register' element={<RegisterPage/>} />
            <Route path='/*' element={<LoginPage loginSuccess={onLoginSuccess} />} />
          </Routes>
        </main>
      </div>
    </ThemeContext.Provider>
    );
  }

  return (
  <ThemeContext.Provider value={{ theme, toggleTheme }}>
    <div className="app-container">
      <header>
        <h1>Aplikasi Catatan</h1>
        <ToggleTheme />
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M10.09 15.59L11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5a2 2 0 00-2 2v4h2V5h14v14H5v-4H3v4a2 2 0 002 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg>
        <button onClick={onLogout}>Logout ({authedUser.name})</button>
      </header>
      <main>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/notes/:id' element={<DetailPage />} />
          <Route path='/*' element={<NotFoundPage/>} />
        </Routes>
      </main>
    </div>
  </ThemeContext.Provider>
  );
};

export default App;