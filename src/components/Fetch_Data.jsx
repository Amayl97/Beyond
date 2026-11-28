import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import Product_details from "./Product_details";

function Fetch_Data() {
  const [loading, setLoading] = useState(true);
  const [apiData, setApiData] = useState(null);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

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
    <div>
      <div>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <button>search</button>
      </div>

      <div className="list_items">
        {loading ? (
          <p>Loading products...</p>
        ) : error ? (
          <p>{error}</p>
        ) : selectedProduct !== null ? (
          <Product_details
            product={selectedProduct}
            onBack={() => setSelectedProduct(null)}
          />
        ) : filteredProduct.length === 0 ? (
          <p>No products found.</p>
        ) : (
          filteredProduct.map((product) => (
            <div key={product.id}>
              <img src={product.thumbnail} alt={product.title} />
              <h3>{product.title}</h3>
              <p>${product.price}</p>
              <div className="btns">
                <button onClick={() => setSelectedProduct(product)}>
                  view details
                </button>
                <button>
                  <Heart />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Fetch_Data;
