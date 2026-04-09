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
        // Extract all products from the nested structure with parent ID
        let allProducts = [];
        data.forEach(item => {
          if (item.products && Array.isArray(item.products)) {
            item.products.forEach(product => {
              allProducts.push({
                ...product,
                parentDocumentId: item._id // Add parent document ID
              });
            });
          }
        });
        
        // Filter for mens products (you might need to adjust this logic)
        let mens = allProducts.filter(p => p.brand === "Fear of God");
        
        if (typeFilter) {
          mens = mens.filter(p => p.type === typeFilter);
        }
        
        setProducts(mens);
      });
  }, [typeFilter]);

  return (
    <div className="page">
      <h2 className="title">
        MEN'S COLLECTION {typeFilter && `- ${typeFilter.toUpperCase()}`}
      </h2>

      <div className="grid">
       {products.map((p) => (
  <div 
    className="item" 
    key={p._id || p.id}
    onClick={() => navigate(`/product/${p.parentDocumentId}`)}
  >
    
    <div className="image-box">
      <img src={p.colors && p.colors[0] && p.colors[0].images && p.colors[0].images[0] ? p.colors[0].images[0] : ''} alt={p.name} />
    </div>

    <div className="info">
      <p className="brand">{p.brand}</p>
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