import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Product.css";

function SingleProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    fetch(`http://localhost:5000/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then(data => {
        // Extract the actual product from nested structure
        let actualProduct = null;
        if (data.products && data.products.length > 0) {
          actualProduct = data.products[0];
        } else {
          actualProduct = data;
        }
        setProduct(actualProduct);
        
        // Set default size if available
        if (actualProduct.sizes && actualProduct.sizes.length > 0) {
          const availableSize = actualProduct.sizes.find(s => s.available)?.value || actualProduct.sizes[0].value;
          setSelectedSize(availableSize);
        }
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size");
      return;
    }
    
    // Add to cart logic here
    const cartItem = {
      ...product,
      selectedSize,
      quantity,
      cartId: Date.now()
    };
    
    // Get existing cart or create new one
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
    existingCart.push(cartItem);
    localStorage.setItem('cart', JSON.stringify(existingCart));
    
    alert(`Added ${quantity} x ${product.name} (Size: ${selectedSize}) to cart`);
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      alert("Please select a size");
      return;
    }
    // Navigate to checkout
    navigate('/checkout');
  };

  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  if (loading) return (
    <div className="single-product-page">
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Searching for excellence...</p>
      </div>
    </div>
  );
  
  if (error || !product) return (
    <div className="single-product-page">
      <div className="error-container">
        <h2>{error || "Product not found"}</h2>
        <button onClick={() => navigate('/')} className="back-to-shop">Return to Collection</button>
      </div>
    </div>
  );

  const productImages = product.colors
  ? product.colors.flatMap(color => color.images || [])
  : [];

  return (
    <div className="single-product-page">
      <div className="product-container">
        
        {/* Product Images Section */}
        <div className="product-images">
          <div className="main-image">
            <img 
              src={productImages[selectedImage]} 
              alt={product.name}
              className="product-main-img"
            />
          </div>
          
          {productImages.length > 1 && (
            <div className="image-thumbnails">
              {productImages.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${product.name} ${index + 1}`}
                  className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Product Details Section */}
        <div className="product-details">
          <div className="product-header">
            <p className="product-brand">{product.brand || 'Fear of God'}</p>
            <h1 className="product-name">{product.name}</h1>
            
            <div className="product-price">
              <span className="current-price">Rs. {product.price}</span>
              {product.originalPrice && (
                <span className="original-price">Rs. {product.originalPrice}</span>
              )}
            </div>
          </div>

          {/* Size Selector */}
          <div className="size-selector">
            <h3>Size</h3>
            <div className="size-options">
              {(product.sizes || []).map((sizeObj) => (
                <button 
                  key={sizeObj.value}
                  className={`size-btn ${selectedSize === sizeObj.value ? 'selected' : ''}`}
                  onClick={() => sizeObj.available && setSelectedSize(sizeObj.value)}
                  disabled={!sizeObj.available}
                >
                  {sizeObj.value}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="quantity-selector">
            <h3>Quantity</h3>
            <div className="quantity-controls">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="quantity-btn"
              >
                —
              </button>
              <input
                type="number"
                value={quantity}
                readOnly
                className="quantity-input"
              />
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="quantity-btn"
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="product-actions">
            <button onClick={handleAddToCart} className="add-to-cart-btn">
              Add to Bag
            </button>
            <button onClick={handleBuyNow} className="buy-now-btn">
              Buy It Now
            </button>
          </div>

          {/* Product Features */}
          <div className="product-features">
            <div className="feature">✓ Global Shipping</div>
            <div className="feature">✓ Authentic Design</div>
          </div>

          {/* Info Accordions */}
          <div className="product-info-accordions">
            <div className={`accordion-item ${openAccordion === 0 ? 'open' : ''}`}>
              <div className="accordion-header" onClick={() => toggleAccordion(0)}>
                Description <span className="accordion-icon">+</span>
              </div>
              <div className="accordion-content">
                <p>{product.description || 'The Clean Neck Tee is crafted in the Portugal from cotton-rayon jersey and features a garment wash with a stone wash for an authentic vintage appearance. Designed in a relaxed fit, the tee features a rib-knit crewneck. The piece is finished with the iconic Fear of God four-stitch label at the back collar.'}</p>
              </div>
            </div>

            <div className={`accordion-item ${openAccordion === 1 ? 'open' : ''}`}>
              <div className="accordion-header" onClick={() => toggleAccordion(1)}>
                Shipping & Returns <span className="accordion-icon">+</span>
              </div>
              <div className="accordion-content">
                <p>Standard delivery in 3-5 business days. Returns accepted within 14 days of delivery. Must be in original packaging with tags attached.</p>
              </div>
            </div>

            <div className={`accordion-item ${openAccordion === 2 ? 'open' : ''}`}>
              <div className="accordion-header" onClick={() => toggleAccordion(2)}>
                Details & Care <span className="accordion-icon">+</span>
              </div>
              <div className="accordion-content">
                <ul>
                  <li>100% Premium Cotton</li>
                  <li>Hand wash recommended</li>
                  <li>Signature Oversized Fit</li>
                  <li>Imported</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SingleProduct;