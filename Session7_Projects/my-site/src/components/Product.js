import React, { Component } from "react";
import { useParams } from "react-router-dom";

function Product() {
  const params = useParams();
  return (
    <div style={{ background: "yellow" }}>
      <h1>Product</h1>
      <h2>Id : {params.id}</h2>
    </div>
  );
}

export default Product;
