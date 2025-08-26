import React, { Component } from "react";
import Header from "./Header";
import ProductList from "./ProductList";
import Cart from "./Cart";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface State {
  products: Product[];
  cart: Product[];
}

export default class Exercise07 extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      products: [
        {
          id: 1,
          name: "Samsung Galaxy",
          price: 20000000,
          image:
            "https://cdn.tgdd.vn/Products/Images/42/228744/samsung-galaxy-s21-5g-thumb-600x600.jpg",
        },
        {
          id: 2,
          name: "Iphone14 Promax",
          price: 20500000,
          image:
            "https://cdn.tgdd.vn/Products/Images/42/289703/iphone-14-pro-max-tim-thumb-600x600.jpg",
        },
        {
          id: 3,
          name: "Oppo A9",
          price: 23000000,
          image:
            "https://cdn.tgdd.vn/Products/Images/42/210642/oppo-a9-thumb-600x600.jpg",
        },
      ],
      cart: [],
    };
  }

  render() {
    const { products, cart } = this.state;
    return (
      <div>
        <Header />
        <ProductList products={products} />
        <Cart cart={cart} />
      </div>
    );
  }
}
