

function Product_details({product, onBack}){
    return(
        <div>
    <button onClick={onBack}>Back</button>
      <div key={product.id}>
       <img src={product.thumbnail} alt={product.title} />
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <p>${product.price}</p>
      </div>
      </div>
    );
}

export default Product_details;