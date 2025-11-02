import "./App.css";
import IdCard from "./IdCard";
import Random from "./Random";

function App() {
  return (
    <div className="App">
      <h1> LAB | React Training</h1>

      <IdCard
        lastName="Doe"
        firstName="John"
        gender="male"
        height={178}
        birth={new Date("1992-07-14").toDateString()}
        picture="https://randomuser.me/api/portraits/men/44.jpg"
      />
      <IdCard
        lastName="Delores "
        firstName="Obrien"
        gender="female"
        height={165}
        birth={new Date("1995-05-20").toDateString()}
        picture="https://randomuser.me/api/portraits/women/44.jpg"
      />
      <Random min={1} max={100} />
    </div>
  );
}

export default App;
