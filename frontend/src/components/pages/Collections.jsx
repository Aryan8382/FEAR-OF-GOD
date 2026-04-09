import React from "react";
import "./Collections.css";

export default function Collections() {

  const images = [
    "https://fearofgod.com/cdn/shop/files/LOOK_2.png",
    "https://fearofgod.com/cdn/shop/files/LOOK_3.png",
    "https://fearofgod.com/cdn/shop/files/LOOK_4.png",
    "https://fearofgod.com/cdn/shop/files/LOOK_5.png",
    "https://fearofgod.com/cdn/shop/files/LOOK_6.png",
    "https://fearofgod.com/cdn/shop/files/LOOK_7.png",
    "https://fearofgod.com/cdn/shop/files/LOOK_8.png",
    "https://fearofgod.com/cdn/shop/files/LOOK_9.png",
    "https://fearofgod.com/cdn/shop/files/LOOK_10.png",
  ];

  return (
    <>
      {/* TOP SECTION */}
      <section className="collection">
        <div className="collection-container">

          <div className="collection-text">
            <h2>Collection Nine Menswear</h2>

            <p>For Collection Nine, Fear of God draws from the visual and metaphoric field of baseball: a realm embedded deeply in America’s culture and the vision of Fear of God. “The one constant in American history is baseball, a mark of the times.” reflects Jerry Lorenzo. “And growing up in a baseball family, nine is the perfect number. Nine players in the field, nine innings, nine fruits of the spirit; nine as a symbol of completion.” Translated from the ethereal to the physical, what emerges is the refined sophistication of the house’s shapes and silhouettes, imbued with the honesty of American tailoring and sportswear. Here is one of the enduring signposts of American culture, reflected through the distinct Fear of God perspective.</p>

            <button>SHOP</button>
          </div>

          <div className="collection-image">
            <img
              src="https://fearofgod.com/cdn/shop/files/LOOK_1_1_c2ac95d9-d9c7-414d-9960-c17df3df4c25_x1800.png?v=1759108672"
              alt="menswear"
            />
          </div>

        </div>
      </section>

      <section className="gallery">
        <div className="gallery-container">
          {images.map((img, index) => (
            <div className="gallery-item" key={index}>

              <img src={img} alt="look" />

              {/* 🔥 HOVER OVERLAY */}
              <div className="overlay">
                <h3>{String(index + 1).padStart(2, "0")}</h3>
                <button>View Look</button>
              </div>

            </div>
          ))}
        </div>
      </section>
    </>
  );
}