import { useState } from 'react';

function LoginRegister() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:8080/submit-detail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.text();
      setMessage(data);
    } catch (error) {
      console.error("Error connecting to backend:", error);
      setMessage("Failed to connect to backend server.");
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Sign Up / Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username: </label>
          <input 
            type="text" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            required 
          />
        </div>
        <br />
        <div>
          <label>Password: </label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
        </div>
        <br />
        <button type="submit">Submit Credentials</button>
      </form>
      {message && <p><strong>Server says:</strong> {message}</p>}
    </div>
  );
}

export default LoginRegister;