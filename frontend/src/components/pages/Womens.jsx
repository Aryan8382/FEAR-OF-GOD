import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "./Product.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();
  const typeFilter = searchParams.get('type');
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then(res => res.json())
      .then(data => {
        let womens = data.filter(p => p.category === "womens");
        
        if (typeFilter) {
          womens = womens.filter(p => p.type === typeFilter);
        }
        
        setProducts(womens);
      });
  }, [typeFilter]);

  return (
    <div className="page">
      <h2 className="title">
        WOMEN'S COLLECTION {typeFilter && `- ${typeFilter.toUpperCase()}`}
      </h2>

      <div className="grid">
       {products.map((p) => (
  <div 
    className="item" 
    key={p._id}
    onClick={() => navigate(`/product/${p._id}`)}
  >
    
    <div className="image-box">
      <img src={p.image} alt={p.name} />
    </div>

    <div className="info">
      <p className="brand">Fear of God</p>
      <p className="name">{p.name}</p>
      <p className="price">Rs. {p.price}</p>
    </div>

  </div>
))}
      </div>
    </div>
  );
}

export default Products;