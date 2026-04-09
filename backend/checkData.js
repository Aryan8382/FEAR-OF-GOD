const mongoose = require('mongoose');
const Product = require('./model/Products');
require('./config/db');

async function checkData() {
  try {
    const products = await Product.find({});
    console.log('Products in database:');
    console.log(JSON.stringify(products, null, 2));
    
    if (products.length === 0) {
      console.log('No products found. Inserting sample data...');
      
      const sampleData = {
        stock: 0,
        products: [{
          id: "fg-jacket-001",
          name: "Double Weave Wool Crewneck Jacket",
          brand: "Fear of God",
          price: 161500,
          currency: "INR",
          colors: [{
            name: "Black",
            images: [
              "https://fearofgod.com/cdn/shop/files/0067_9CS26_L04_0892_900x.jpg",
              "https://fearofgod.com/cdn/shop/files/0075_9CS26_L07_1196_900x.jpg"
            ]
          }],
          sizes: [
            { value: "44", available: false },
            { value: "46", available: false },
            { value: "48", available: true },
            { value: "50", available: true },
            { value: "52", available: true },
            { value: "54", available: false },
            { value: "56", available: false }
          ],
          variants: [
            { color: "Black", size: "44", available: false },
            { color: "Black", size: "46", available: false },
            { color: "Black", size: "48", available: true },
            { color: "Black", size: "50", available: true },
            { color: "Black", size: "52", available: true },
            { color: "Black", size: "54", available: false },
            { color: "Black", size: "56", available: false }
          ],
          description: "The Crewneck Jacket is tailored from double-weave virgin wool with a matte finish, offering a substantial, sculptural weight and all-season volume.",
          details: [
            "93% Virgin Wool, 4% Elastane, 3% Polyamide",
            "Full lining",
            "Belt closure",
            "Single lapel",
            "Side pockets",
            "Made in Italy"
          ],
          shipping: {
            note: "Duties and taxes displayed at checkout",
            processingTime: "2-5 business days"
          }
        }]
      };
      
      const product = new Product(sampleData);
      await product.save();
      console.log('Sample product inserted with ID:', product._id);
      
      // Show all products again
      const allProducts = await Product.find({});
      console.log('\nAll products after insertion:');
      allProducts.forEach(p => {
        console.log('Product ID:', p._id.toString());
        console.log('Product Name:', p.products[0]?.name);
      });
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkData();
