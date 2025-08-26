import React, { Component } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface Props {
  cart: Product[];
}

export default class Cart extends Component<Props> {
  render() {
    const { cart } = this.props;

    return (
      <div
        style={{
          border: "1px solid #ccc",
          padding: "15px",
          borderRadius: "8px",
          backgroundColor: "#f9f9f9",
          margin: "20px",
          width: "350px",
        }}
      >
        <h2> Giỏ hàng</h2>
        {cart.length === 0 ? (
          <p></p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {cart.map((item) => (
              <li
                key={item.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "10px",
                }}
              >
                <span>{item.name}</span>
                <span>{item.price.toLocaleString()}₫</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
}
