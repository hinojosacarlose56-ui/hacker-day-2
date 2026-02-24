import React, { createContext, useState } from 'react';

export const TitleContext = createContext();

export const TitleProvider = ({ children }) => {
  // state lives here and is provided to any consumer components
  const [name, setName] = useState('');

  const value = {
    name,
    setName,
  };

  return (
    <TitleContext.Provider value={value}>
      {children}
    </TitleContext.Provider>
  );
};
