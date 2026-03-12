import React, { useEffect, useState } from "react";

function Requests({ setCurrentPage }) {

  const [requests, setRequests] = useState([]);
  const userId = 1;

  useEffect(() => {

    fetch(`http://localhost:5000/api/requests/${userId}`)
      .then(res => res.json())
      .then(data => setRequests(data));

  }, []);

  const accept = (id) => {

    fetch(`http://localhost:5000/api/accept/${id}`, {
      method: "POST"
    }).then(() => {
  setRequests(prev => prev.filter(r => r.id !== id));
});

  };

  const reject = (id) => {

    fetch(`http://localhost:5000/api/reject/${id}`, {
      method: "POST"
    }).then(() => {
  setRequests(prev => prev.filter(r => r.id !== id));
});

  };

  return (

    <div>

      <h2>Connection Requests</h2>

      {requests.map((r) => (

        <div key={r.id}>

          <h3>{r.name}</h3>

          <p>{r.skill}</p>

          <button onClick={() => accept(r.id)}>
            Accept
          </button>

          <button onClick={() => reject(r.id)}>
            Reject
          </button>

        </div>

      ))}

      <button onClick={() => setCurrentPage("home")}>
        Back
      </button>

    </div>

  );

}

export default Requests;