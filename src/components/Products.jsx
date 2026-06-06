
import "./Products.css";
function Products() {
  const products = [
    {
      name: "T-Shirt",
      price: "₹799",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
    },
    {
      name: "Shoes",
      price: "₹1999",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },
    {
      name: "Watch",
      price: "₹1499",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
    },
    {
      name: "Jacket",
      price: "₹2499",
      image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234"
    }
  ];

  return (
    <div className="products">
      <h2>Featured Products</h2>

      <div className="cards">
        {products.map((item, index) => (
          <div className="card" key={index}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;