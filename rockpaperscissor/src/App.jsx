import Box from "./components/Box";
import "./App.css";
import { useState, useEffect } from "react";

// Two boxes
// 3 option button
// Show the selected value when button is clicked
// Computer random value return
// Show result win/lose/draw
// Win = Green , Los = Red , Draw = Black

const options = {
  rock: {
    name: "Rock",
    img: "/images/rock.jpg",
  },
  paper: {
    name: "Paper",
    img: "/images/paper.jpg",
  },
  scissor: {
    name: "Scissor",
    img: "/images/scissor.jpg",
  },
};

function App() {
  const [userChoice, setUserChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState("");

  const handleClick = (choice) => {
    const randNum = Math.floor(Math.random() * 3);
    const randomChoice = Object.keys(options)[randNum];

    setUserChoice(options[choice]);
    setComputerChoice(options[randomChoice]);

    setResult(determineWinner(options[choice], options[randomChoice]));
  };

  const determineWinner = (user, computer) => {
    if (user.name === computer.name) {
      setResult("Draw");
    } else if (user.name === "Rock") {
      return computer.name === "Scissor" ? "Win" : "Lose";
    } else if (user.name === "Paper") {
      return computer.name === "Rock" ? "Win" : "Lose";
    } else if (user.name === "Scissor") {
      return computer.name === "Paper" ? "Win" : "Lose";
    }
  };

  return (
    <>
      <div className="container">
        <Box title={"You"} imgSrc={userChoice?.img} result={result} />
        <Box title={"Computer"} imgSrc={computerChoice?.img} result={result} />
      </div>
      <div className="buttons">
        <button onClick={() => handleClick("rock")}>Rock</button>
        <button onClick={() => handleClick("paper")}>Paper</button>
        <button onClick={() => handleClick("scissor")}>Scissor</button>
      </div>
    </>
  );
}

export default App;
