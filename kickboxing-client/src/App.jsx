import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  // 1. State to store our sessions
  const [sessions, setSessions] = useState([]);

  // 2. Fetch data when the page loads
  useEffect(() => {
    // IMPORTANT: Replace '7000' with your actual API port!
    // You can find the port in the address bar when you run your API (Swagger).
      axios.get('http://localhost:5174/api/Sessions') 
      .then(response => {
        console.log("Data received:", response.data);
        setSessions(response.data);
      })
      .catch(error => {
        console.error("Error fetching data:", error);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Kickboxing Club Sessions</h1>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
        {sessions.map(session => (
          <div key={session.sessionID} style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "8px" }}>
            
            {/* Display Session Type */}
            <h2>{session.sessionType?.typeTitle}</h2>
            
            <p><strong>Focus:</strong> {session.focus}</p>
            <p><strong>Time:</strong> {session.startTime}</p>
            
            {/* Display Trainer Name (nested object) */}
            <p><strong>Trainer:</strong> {session.trainer?.user?.firstName} {session.trainer?.user?.lastName}</p>
            
          </div>
        ))}
      </div>
    </div>
  )
}

export default App