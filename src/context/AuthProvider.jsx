import React, { useState, createContext, useEffect } from 'react';
import { getLocalStorage, setLocalStorage } from '../utils/LocalStorage';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
// localStorage.clear()
  const [userData, setuserData] = useState(null);

  // useEffect(() => {
  //   setLocalStorage()
  //   const { employees, admin } = getLocalStorage();
  //   setuserData({ employees, admin });
  // }, []);

  useEffect(() => {
  const existingData = getLocalStorage();
  if (!existingData.employees || !existingData.admin) {
    setLocalStorage();
  }
  const { employees } = getLocalStorage();
  setuserData( employees);
  
}, []);


  return (
    <div>
      <AuthContext.Provider value={[userData,setuserData]}>
        {children}
      </AuthContext.Provider>
    </div>
  );
};

export default AuthProvider;







