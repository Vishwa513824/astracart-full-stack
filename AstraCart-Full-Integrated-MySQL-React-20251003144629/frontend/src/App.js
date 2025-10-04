import React, {useState} from 'react';
import Products from './components/Products';
import Login from './components/Login';
import Signup from './components/Signup';
import './index.css';

export default function App(){
  const [view, setView] = useState('products'); // 'login'|'signup'|'products'
  return (
    <div className="app">
      <header className="site-header">
        <div className="brand">AstraCart</div>
        <nav>
          <button onClick={()=>setView('products')}>Home</button>
          <button onClick={()=>setView('login')}>Login</button>
          <button onClick={()=>setView('signup')}>Signup</button>
        </nav>
      </header>
      <main className="main">
        {view === 'products' && <Products />}
        {view === 'login' && <Login onSwitch={()=>setView('signup')} />}
        {view === 'signup' && <Signup onSwitch={()=>setView('login')} />}
      </main>
      <footer className="site-footer">© AstraCart</footer>
    </div>
  );
}
