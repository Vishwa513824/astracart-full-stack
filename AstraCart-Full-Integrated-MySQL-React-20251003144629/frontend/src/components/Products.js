import React, {useState, useEffect} from 'react';

const API = process.env.REACT_APP_API_URL || 'http://localhost:8080';

export default function Products(){
  const [items,setItems]=useState([]);
  const [loading,setLoading]=useState(true);
  const token = localStorage.getItem('token');
  useEffect(()=>{
    const fetchProducts = async ()=>{
      try{
        const res = await fetch(`${API}/api/clothes`, {
          headers: token ? {'Authorization':'Bearer '+token} : {}
        });
        const data = await res.json();
        setItems(data);
      }catch(err){
        console.error(err);
      }finally{
        setLoading(false);
      }
    };
    fetchProducts();
  },[token]);

  if(loading) return <div className="center">Loading products...</div>;
  return (
    <div className="products-page">
      <h1>Featured Clothes</h1>
      <div className="grid">
        {items.map(it=>(
          <div className="card" key={it.id}>
            <div className="img-wrap">
              <img src={it.imageUrl || it.image_url} alt={it.name} />
            </div>
            <div className="card-body">
              <h3>{it.name}</h3>
              <p className="price">₹{it.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
