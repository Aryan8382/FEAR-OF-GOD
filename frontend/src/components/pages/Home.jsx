import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>

      {/* ================= HERO ================= */}
      <section className="hero">
        <div className="hero-content">
          <Link to="/collections">
            <button>SHOP</button>
          </Link>
        </div>
      </section>


      {/* ================= TWO COLUMN ================= */}
      <section className="two-column">
        <h2>ESSENTIALS SPRING</h2>

        <div className="columns">

          {/* MENS */}
          <div className="column">
            <Link to="/mens">
              <img
                src="https://fearofgod.com/cdn/shop/files/SP26_F_L21_2228_copy.jpg"
                alt="Mens Collection"
              />
              <div className="cta">SHOP MENS</div>
            </Link>
          </div>

          {/* WOMENS */}
          <div className="column">
            <Link to="/womens">
              <img
                src="https://fearofgod.com/cdn/shop/files/SP26_FW_L31-P_3153_copy.jpg"
                alt="Womens Collection"
              />
              <div className="cta">SHOP WOMENS</div>
            </Link>
          </div>

        </div>
      </section>


      {/* ================= SINGLE IMAGE BANNER ================= */}
      <section className="single-image">

        {/* RESPONSIVE IMAGE */}
        <picture>
          {/* MOBILE */}
          <source
            media="(max-width: 767px)"
            srcSet="
              https://fearofgod.com/cdn/shop/files/MOBILE_BANNER_4b2393b8-36d1-4fb3-b0d6-3e596eac5161_x600@2x.jpg 400w,
              https://fearofgod.com/cdn/shop/files/MOBILE_BANNER_4b2393b8-36d1-4fb3-b0d6-3e596eac5161_x800@2x.jpg 800w
            "
          />

          {/* TABLET + DESKTOP */}
          <source
            media="(min-width: 768px)"
            srcSet="
              https://fearofgod.com/cdn/shop/files/Desktop_5da2d4b7-1827-4efd-b907-2ba1f12162bb_x800.jpg 800w,
              https://fearofgod.com/cdn/shop/files/Desktop_5da2d4b7-1827-4efd-b907-2ba1f12162bb_x1400.jpg 1400w
            "
          />

          {/* FALLBACK */}
          <img
            src="https://fearofgod.com/cdn/shop/files/Desktop_5da2d4b7-1827-4efd-b907-2ba1f12162bb_x800.jpg"
            alt="Collection Banner"
          />
        </picture>

        {/* BUTTONS */}
        <div className="banner-buttons">
          <Link to="/discover" className="btn">
            DISCOVER
          </Link>
          <Link to="/shop" className="btn">
            SHOP
          </Link>
        </div>

      </section>

    </main>
  );
}