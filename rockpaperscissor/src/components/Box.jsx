import "./Box.scss";

const Box = ({
  title,
  imgSrc = "../../public/images/default.png",
  result = "Draw",
}) => {
  if (title === "Computer" && result !== "Draw") {
    if (result === "Win") {
      result = "Lose";
    } else if (result === "Lose") {
      result = "Win";
    }
  }
  return (
    <div className={`box ${result.toLowerCase()}`}>
      <h1>{title}</h1>
      <img src={imgSrc} alt={title} />
      <h2>{result}</h2>
    </div>
  );
};

export default Box;
