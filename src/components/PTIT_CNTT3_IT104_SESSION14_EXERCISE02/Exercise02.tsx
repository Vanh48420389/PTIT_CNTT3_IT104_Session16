import React, { Component } from 'react';

interface State {
  isLoggedIn: boolean;
}

export default class Exercise02 extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      isLoggedIn: false,
    };
  }

  handleToggleLogin = () => {
    this.setState((prevState) => ({
      isLoggedIn: !prevState.isLoggedIn,
    }));
  };

  render() {
    return (
      <div>
        {this.state.isLoggedIn ? (
          <h3> Xin chào, User!</h3>
        ) : (
          <h3> Vui lòng đăng nhập để tiếp tục.</h3>
        )}

        <button onClick={this.handleToggleLogin}>
          {this.state.isLoggedIn ? 'Đăng xuất' : 'Đăng nhập'}
        </button>
      </div>
    );
  }
}
