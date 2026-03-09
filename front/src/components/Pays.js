import React, { useEffect, useState } from "react";
import axios from "axios";

const Pays = () => {
  const [data, setData] = useState([]);
  const [Rvalue, setRvalue] = useState(5);
  const [selectContinent, setSelectContinent] = useState("");

  const continent = [
    "Africa",
    "Americas",
    "Asia",
    "Europe",
    "Oceania",
    "Antarctic",
  ];

  useEffect(() => {
    axios
      .get("https://restcountries.com/v3.1/all?fields=name,flags,region")
      .then((res) => setData(res.data));
  }, []);

  return (
    <div>
      <h1>Our contries</h1>
      <ul>
        <input
          type="range"
          min="1"
          max="250"
          defaultValue={Rvalue}
          onChange={(e) => setRvalue(e.target.value)}
        />
        <input type="text" value={Rvalue} />

        {continent.map((element) => (
          <li>
            <input
              type="radio"
              id={element}
              name="continentRadio"
              onChange={(e) => setSelectContinent(e.target.id)}
            />
            <label htmlFor={element}>{element}</label>
          </li>
        ))}
      </ul>
      {/* Afficharge conditionnelle */}
      {selectContinent && (
        <button onClick={setSelectContinent}>Annuler la recherche</button>
      )}
      <ul>
        {data
          .filter((Pays) => Pays.region.includes(selectContinent))
          .slice(0, Rvalue)
          .map((Pays) => (
            <li>{Pays.name.common}</li>
          ))}
      </ul>
      <ul>
        {data
          .filter((Pays) => Pays.region.includes(selectContinent))
          .slice(0, Rvalue)
          .map((Pays) => (
            <li>
              <img src={Pays.flags.png} alt="" />
            </li>
          ))}
      </ul>
    </div>
  );
};

export default Pays;
