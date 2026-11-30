import { ArrowLeft } from "lucide-react";

function Product_details({ product, onBack }) {
  return (
    <div className="detailCont">
      <button onClick={onBack} className="backBtn"><ArrowLeft size={24} /></button>
      <div key={product.id} className="productDetail">
        <img src={product.thumbnail} alt={product.title} />
        <div className="details">
        <h3>{product.title}</h3>
        <p className="desc">{product.description}</p>
        <p className="price" id="prodPrice">${product.price}</p>
        </div>
       
      </div>
    </div>
  );
}

export default Product_details;
