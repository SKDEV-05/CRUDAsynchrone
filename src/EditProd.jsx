

import React, { useState } from "react";
import { useDispatch } from "react-redux";7
import { updateData } from "./thunks/thunks";
import { useNavigate ,useLocation} from "react-router-dom";
function ProductForm() {
    const location = useLocation();
    const product = location.state?.product;
  const [formData, setFormData] = useState({
    id: product?.id ,
    nameProduct: product?.nameProduct || "",
    descriptionProduct: product?.descriptionProduct || "",
    priceProduct: Number(product?.priceProduct || 0),
    qtyProduct: Number(product?.qtyProduct || 0),
  });

  const dispatch = useDispatch()
  const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.type === "number" ? Number(e.target.value) : e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    
    dispatch(updateData(formData))
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Product Name</label>
        <input
          type="text"
          name="nameProduct"
          value={formData.nameProduct}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Description</label>
        <input
          type="text"
          name="descriptionProduct"
          value={formData.descriptionProduct}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Price</label>
        <input
          type="number"
          name="priceProduct"
          value={formData.priceProduct}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Quantity</label>
        <input
          type="number"
          name="qtyProduct"
          value={formData.qtyProduct}
          onChange={handleChange}
        />
      </div>

      <button type="submit">Add Product</button>
    </form>
  );
}

export default ProductForm;
