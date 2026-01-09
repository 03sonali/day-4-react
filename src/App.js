import "./App.css";
import Card from "./Components/Card";

function App() {
  const data = [
    {
      name: "Sonali",
      lname: "Tapaniya",
      math: 96,
      eng: 89,
      bio: 77,
      phy: 99,
      sci: 78,
    },
    {
      name: "Vrushti",
      lname: "Sutariya",
      math: 96,
      eng: 89,
      bio: 77,
      phy: 99,
      sci: 78,
    },
    {
      name: "Jinal",
      lname: "Tapaniya",
      math: 96,
      eng: 89,
      bio: 77,
      phy: 99,
      sci: 78,
    },
    {
      name: "Mansi",
      lname: "Tapaniya",
      math: 96,
      eng: 89,
      bio: 77,
      phy: 99,
      sci: 78,
    },
    {
      name: "Nency",
      lname: "Vaghasiya",
      math: 96,
      eng: 89,
      bio: 77,
      phy: 99,
      sci: 78,
    },
    {
      name: "Prince",
      lname: "Tapaniya",
      math: 96,
      eng: 89,
      bio: 77,
      phy: 99,
      sci: 78,
    },
    {
      name: "Dhara",
      lname: "Kaklotar",
      math: 96,
      eng: 89,
      bio: 77,
      phy: 99,
      sci: 78,
    },
  ];

  return (
    <div className="App">
      <table className="demo" border={1}>
        <tr>
          <th>Name</th>
          <th>Lname</th>
          <th>Maths</th>
          <th>English</th>
          <th>Biology</th>
          <th>Physics</th>
          <th>Science</th>
          <th>Total</th>
          <th>Percentage</th>
        </tr>
        {data.map((el) => {
          console.log(el.lname);

          return (
            <Card
              name={el.name}
              lname={el.lname}
              math={el.math}
              eng={el.eng}
              bio={el.bio}
              phy={el.phy}
              sci={el.sci}
            />
          );
        })}
      </table>
    </div>
  );
}

export default App;
