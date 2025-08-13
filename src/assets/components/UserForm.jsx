import React, {useState, useContext} from "react";
import {UserContext} from "./UserContext"
import { useNavigate } from "react-router-dom";

export default function UserForm({onSubmit}){
    const [inputName, setInputName] = useState("");
    const {setName} = useContext(UserContext);
    const navigate = useNavigate();


    function handleInputChange(e){
        setInputName(e.target.value);
    
    }

    function handleSubmit(e) {
        e.preventDefault();
        setName(inputName);
        if (onSubmit) onSubmit(inputName);
        navigate("/quiz");
    }

    return(
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name:</label>
            <input type="text" id="name" value={inputName} onChange={handleInputChange}/>
            <button type="submit">Submit</button>
        </form>
    )

} 