import { useState, useEffect } from "react";
import {Routes, Route} from "react-router-dom";
import Header from "./assets/components/Header.jsx";
import UserProvider from "./assets/components/UserContext.jsx"
import Questions from "./assets/components/Questions.jsx"
import UserForm from "./assets/components/UserForm.jsx"
import Results from "./assets/components/Results.jsx";

export default function App() {

  const [currentQuestionIndex , setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [userName, setUserName] = useState("");
  const [element, setElement] = useState("");
  //const [artwork, setArtwork] = useState(null);

  function handleAnswer(answer){
    setAnswers([...answers, answer]);
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  }

  function handleFormSubmit(name){
    setUserName(name)
  }

  function determineElement(answers){
    const counts = {};
    answers.forEach(function(answer) {
      const element = elements[answer];
      counts[element] = (counts[element] || 0) + 1;
    })
     return Object.keys(counts).reduce(function(a, b) {
    return counts[a] > counts[b] ? a : b
  });
  }
  
  useEffect(
  function () {
    if (currentQuestionIndex === questions.length) {
      const selectedElement = determineElement(answers);
      setElement(selectedElement);
    }
  },
  [currentQuestionIndex]
);
  

  const questions = [
    {
      question: "What is your favorite color?",
      options: ["Red","Blue","Green","Yellow"],
    },
    {
      question: "What is your favorite football team?",
      options: ["Real Madrid","FC Barcelona","Manchester United","Arsenal FC"],
    },
    {
      question: "What is your favorite music genre?",
      options: ["Rock","Jazz","Rap/Hip Hop","Classic"],
    },
  ]

  const keywords={
    Fire: "fire",
    Water: "water",
    Earth: 'earth',
    Air: 'air',
  }

  const elements= {
    "Red" : "Fire",
    "Blue" : "Water",
    "Green" : "Earth",
    "Yellow" : "Air",

    "Real Madrid" : "Water",
    "FC Barcelona" : "Fire",
    "Manchester United" : "Earth",
    "Arsenal FC" :"Air",

    "Rock" : "Air",
    "Jazz" : "Earth",
    "Rap/Hip Hop": "Water",
    "Classic": "Fire",
  }

  return (
    <UserProvider value={{ name: userName, setName: setUserName }} >
    <Header /> 
    <Routes>
  <Route path="/" element={<UserForm onSubmit={handleFormSubmit} />} />
  <Route
    path="/quiz"
    element={
      currentQuestionIndex < questions.length ? (
        <Questions question={questions[currentQuestionIndex].question} options={questions[currentQuestionIndex].options} onAnswer={handleAnswer} />
      ) : (
        <Results element={element}/>
      )
    }
  />
</Routes>
    </UserProvider>
  )
}

