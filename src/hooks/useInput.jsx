// ? src/hooks/useInput.jsx
import React from 'react';
import { useState } from 'react';

const useInput = (defaultValue = '') => {
  const [value, setValue] = useState(defaultValue);

  const onValueChangeHanlder = (e) => {
    setValue(e.target.value);
  };
  
  return [value, onValueChangeHanlder];
};

export default useInput;