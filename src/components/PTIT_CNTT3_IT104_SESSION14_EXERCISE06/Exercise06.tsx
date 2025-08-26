import React, { Component } from 'react';

interface State {
  isDarkMode: boolean;
}

export default class Exercise06 extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      isDarkMode: false, 
    };
  }

  toggleTheme = () => {
    this.setState((prevState) => ({
      isDarkMode: !prevState.isDarkMode,
    }));
  };

  render() {
    const { isDarkMode } = this.state;

    const themeStyle = {
      backgroundColor: isDarkMode ? '#222' : '#fff',
      color: isDarkMode ? '#fff' : '#000',
      
    };

    return (
      <div style={themeStyle}>
        <h2>
          {isDarkMode
            ? ' Chế độ Tối đang bật'
            : ' Chế độ Sáng đang bật'}
        </h2>
        <button onClick={this.toggleTheme}>
          Chuyển theme
        </button>
      </div>
    );
  }
}
