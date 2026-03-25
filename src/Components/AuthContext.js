import React, { createContext, useState, useContext } from 'react';

// Create a Context
export const MyContext = createContext();

// Create a Provider Component
export const MyProvider = ({ children }) => {
    const [state, setState] = useState({
        roleid:'',
        userName:'',
        studentName:'',
        userId:'',
        
    });

    return (
        <MyContext.Provider value={{ state, setState }}>
            {children}
        </MyContext.Provider>
    );
};

// Create a custom hook to use the context
export function useMyContext()
{
    return useContext(MyContext);
};

