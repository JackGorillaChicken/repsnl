
'use client'
import { useState, useEffect } from 'react';

export default function Admin(){
 const [products,setProducts]=useState<any[]>([]);
 const [name,setName]=useState('');
 useEffect(()=>{
   const p=JSON.parse(localStorage.getItem('products')||'[]');
   setProducts(p);
 },[]);
 function add(){
   const next=[...products,{id:Date.now(),name}];
   setProducts(next);
   localStorage.setItem('products',JSON.stringify(next));
   setName('');
 }
 return <main style={{padding:20}}>
   <h1>Admin Dashboard</h1>
   <input value={name} onChange={e=>setName(e.target.value)} placeholder="Product name"/>
   <button onClick={add}>Add Product</button>
   <ul>{products.map(p=><li key={p.id}>{p.name}</li>)}</ul>
 </main>
}
