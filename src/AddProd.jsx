

import React, { useState } from "react";
import { useDispatch } from "react-redux";7
import { addData } from "./thunks/thunks";
import { useNavigate } from "react-router-dom";
function ProductForm() {
  const [formData, setFormData] = useState({
    nameProduct: "",
    descriptionProduct: "",
    priceProduct: "",
    qtyProduct: "",
  });

  const dispatch = useDispatch()
  const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addData(formData))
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
