import React, { useEffect, useState } from "react";

function Connections({ setCurrentPage }) {

  const [connections, setConnections] = useState([]);

  const userId = 1;

  useEffect(() => {

    fetch(`http://localhost:5000/api/connections/${userId}`)
      .then(res => res.json())
      .then(data => setConnections(data));

  }, []);

  return (

    <div>

      <h2>👥 My Connections</h2>

      {connections.map((c) => (

        <div key={c.id}>

          <h3>{c.name}</h3>

          <p>{c.course}</p>

          <button>
            Chat
          </button>

        </div>

      ))}

      <button onClick={() => setCurrentPage("home")}>
        Back
      </button>

    </div>

  );

}

export default Connections;