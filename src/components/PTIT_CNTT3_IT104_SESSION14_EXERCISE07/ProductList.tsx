import React, { Component } from "react";

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface Props {
  products: Product[];
}

export default class ProductList extends Component<Props> {
  render() {
    const { products } = this.props;
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          padding: "20px",
        }}
      >
        {products.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #eee",
              borderRadius: "6px",
              padding: "15px",
              textAlign: "center",
              boxShadow: "0 0 8px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />
            <h3 style={{ fontSize: "16px", margin: "10px 0" }}>{item.name}</h3>
            <p style={{ color: "red", fontWeight: "bold" }}>
              {item.price.toLocaleString()} ₫
            </p>
            <button
              style={{
                backgroundColor: "#2563eb",
                color: "white",
                padding: "8px 12px",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
               Thêm vào giỏ hàng
            </button>
          </div>
        ))}
      </div>
    );
  }
}
