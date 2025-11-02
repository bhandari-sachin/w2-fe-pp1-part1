// The Random component displays a random integer in the range between min and max (inclusive)
const Random = ({ min, max }) => {
  const randomValue = Math.floor(Math.random() * (max - min + 1)) + min;
  return <div className="id-card">Random Value: {randomValue}</div>;
};

export default Random;
