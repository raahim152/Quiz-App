import React from "react"
import { useContext  } from "react";
import { UserContext } from "./UserContext";

export default function Results ({element}){
     const {name} = useContext(UserContext);

     return (
        <div>
            <p>
                <strong>{name}</strong>, your element is {element}
            </p>
        </div>
     )
}