import React, {useState} from 'react';
const API = process.env.REACT_APP_API_URL || 'http://localhost:8080';

export default function Signup({onSwitch}){
  const [username,setUsername]=useState('');
  const [password,setPassword]=useState('');
  const [msg,setMsg]=useState('');

  const submit = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      const res = await fetch(`${API}/auth/signup`,{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({username,password})
      });
      if(!res.ok) throw new Error('Signup failed');
      setMsg('Signup successful! You can login now.');
    } catch (err) {
      setMsg(err.message);
    }
  }

  return (
    <div className="auth-card">
      <h2>Sign up</h2>
      <form onSubmit={submit}>
        <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Choose username" required />
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Choose password" required />
        <button type="submit">Sign up</button>
      </form>
      {msg && <p className="info">{msg}</p>}
      <p>Already have an account? <button className="link" onClick={onSwitch}>Login</button></p>
    </div>
  );
}
