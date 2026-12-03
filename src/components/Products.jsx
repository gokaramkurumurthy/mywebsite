const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
  },
  {
    id: 2,
    name: "Mobile",
    price: 20000,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
  },
  {
    id: 3,
    name: "Headphones",
    price: 2000,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  }
];

function Products() {
  return (
    <div className="products">
      <h1>Our Products</h1>

      <div className="product-list">
        {products.map((product) => (
          <div className="card" key={product.id}>

            <img src={product.image} alt={product.name} />

            <h3>{product.name}</h3>

            <p>₹{product.price}</p>

            <button>Add to Cart</button>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;