import {Link} from "react-router-dom"

export default function Header(){

    return(
        <div className="quizContainer">
        <h1>Which Element Are You?</h1>
        <h3>(Based on entirely random questions)</h3>
        <Link to="/">Home</Link>
        <Link to="/quiz">Quiz</Link>
        </div>
    )
}