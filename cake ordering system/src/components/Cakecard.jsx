import React from 'react'

export default function Cakecard(cake) {
  return (
   <div className="card">
<img src={cake.image} alt={cake.name} />
<h3>{cake.name}</h3>
<p>Rs. {cake.price}</p>
<button>Add to Cart</button>
</div>
  );
}
