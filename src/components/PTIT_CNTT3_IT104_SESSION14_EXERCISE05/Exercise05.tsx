import React, { Component, type ChangeEvent } from 'react';

interface State {
  name: string;
  email: string;
  age: string;
  error: string;
  submitted: boolean;
}

export default class Exercise05 extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      name: '',
      email: '',
      age: '',
      error: '',
      submitted: false,
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const fieldName = e.target.name;
    const fieldValue = e.target.value;

    if (fieldName === 'name') {
      this.setState({ name: fieldValue });
    } else if (fieldName === 'email') {
      this.setState({ email: fieldValue });
    } else if (fieldName === 'age') {
      this.setState({ age: fieldValue });
    }
  };

  handleSubmit = () => {
    const { name, email, age } = this.state;

    if (!email.includes('@')) {
      this.setState({ error: 'Email không hợp lệ', submitted: false });
      return;
    }

    if (Number(age) < 0) {
      this.setState({ error: 'Tuổi không được âm', submitted: false });
      return;
    }

    this.setState({ error: '', submitted: true });
  };

  handleReset = () => {
    this.setState({
      name: '',
      email: '',
      age: '',
      error: '',
      submitted: false,
    });
  };

  render() {
    return (
      <div>
        <h2>Nhập thông tin người dùng</h2>

        <div>
          <label>Họ và tên: </label>
          <input
            type="text"
            name="name"
            value={this.state.name}
            onChange={this.handleChange}
          />
        </div>

        <div>
          <label>Email: </label>
          <input
            type="text"
            name="email"
            value={this.state.email}
            onChange={this.handleChange}
          />
        </div>

        <div>
          <label>Tuổi: </label>
          <input
            type="number"
            name="age"
            value={this.state.age}
            onChange={this.handleChange}
          />
        </div>

        <button onClick={this.handleSubmit}>Gửi</button>
        <button onClick={this.handleReset} >
          Xóa tất cả
        </button>

        {this.state.error && <p>{this.state.error}</p>}

        {this.state.submitted && (
          <div>
            <h3>Thông tin người dùng:</h3>
            <p>Họ và tên: {this.state.name}</p>
            <p>Email: {this.state.email}</p>
            <p>Tuổi: {this.state.age}</p>
          </div>
        )}
      </div>
    );
  }
}
