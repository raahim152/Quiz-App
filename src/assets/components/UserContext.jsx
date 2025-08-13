import React, {createContext, useContext, useState} from "react";

export const UserContext = createContext();

export default function UserProvider({children, value}){
    const [name, setName] = useState("");

    return <UserContext.Provider value= {value}>{children}</UserContext.Provider>
} 