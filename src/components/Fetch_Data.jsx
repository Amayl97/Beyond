import { useEffect, useState } from "react";
import Product_details from "./Product_details";

function Fetch_Data() {
  const [loading, setLoading] = useState(true);
  const [apiData, setApiData] = useState(null);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [visibleProducts, setVisibleProducts] = useState(6);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        return response.json();
      })
      .then((data) => {
        setApiData(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  const filteredProduct =
    apiData?.products?.filter((product) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase()),
    ) ?? [];

  return (
    <div className="wrapper">
      <div className="inpDiv">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <button className="searchBtn">search</button>
      </div>

      <div className="container">
        {loading ? (
          <p>Loading products...</p>
        ) : error ? (
          <p className="error">{error}</p>
        ) : selectedProduct !== null ? (
          <Product_details
            product={selectedProduct}
            onBack={() => setSelectedProduct(null)}
          />
        ) : filteredProduct.length === 0 ? (
          <p className="error">No products found.</p>
        ) : (
      <div className="list_items" >
      {filteredProduct.slice(0, visibleProducts).map((product) => (
        <div
          key={product.id}
          onClick={() => setSelectedProduct(product)}
          className="productDiv"
        >
          <img src={product.thumbnail} alt={product.title} />
          <p className="title">{product.title}</p>
          <p className="price">${product.price}</p>
        </div>
      ))}
    </div>
        )}

        {selectedProduct === null && filteredProduct.length > visibleProducts && (
             <button onClick={() => setVisibleProducts(visibleProducts + 6)} className="showMore">
              Show More
             </button>
          )}
      </div>
      
    </div>
  );
}

export default Fetch_Data;
