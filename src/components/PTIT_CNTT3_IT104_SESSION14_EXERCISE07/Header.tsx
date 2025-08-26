import React, { Component } from "react";

export default class Header extends Component {
  render() {
    return (
      <div style={{ background: "#f97316", padding: "8px", display: "flex" }}>
        <span style={{ marginRight: "15px", color: "#fff", fontWeight: "bold" }}>
          Trang chủ
        </span>
        <span style={{ color: "#fff", fontWeight: "bold" }}>Danh sách sản phẩm</span>
      </div>
    );
  }
}
