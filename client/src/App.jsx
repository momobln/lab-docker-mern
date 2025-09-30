import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api")
      .then(res => res.json())
      .then(d => setData(d.message));
  }, []);

  return <h1>{data || "Loading..."}</h1>;
}

export default App;
