import React, {useState} from 'react';
const API = process.env.REACT_APP_API_URL || 'http://localhost:8080';

export default function Login({onSwitch}){
  const [username,setUsername]=useState('');
  const [password,setPassword]=useState('');
  const [err,setErr]=useState('');

  const submit = async (e)=>{
    e.preventDefault();
    setErr('');
    try{
      const res = await fetch(`${API}/auth/login`, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({username,password})
      });
      if(!res.ok) throw new Error('Invalid credentials');
      const data = await res.json();
      localStorage.setItem('token', data.token);
      window.location.reload();
    }catch(e){
      setErr(e.message);
    }
  };

  return (
    <div className="auth-card">
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Username" required />
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" required />
        <button type="submit">Login</button>
      </form>
      {err && <p className="error">{err}</p>}
      <p>Don't have an account? <button className="link" onClick={onSwitch}>Sign up</button></p>
    </div>
  );
}
