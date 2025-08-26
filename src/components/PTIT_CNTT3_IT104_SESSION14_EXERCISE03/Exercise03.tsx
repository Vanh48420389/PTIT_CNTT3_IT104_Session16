import React, { Component } from 'react';

export default class Exercise03 extends Component {
  render() {
    const baseStyle = {
      padding: '8px 16px',
      margin: '5px',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '14px',
    };

    return (
      <div>
        <button style={{ ...baseStyle, backgroundColor: '#007bff', color: 'white' }}>
          Primary
        </button>

        <button style={{ ...baseStyle, backgroundColor: '#6c757d', color: 'white' }}>
          Secondary
        </button>

        <button style={{ ...baseStyle, backgroundColor: '#28a745', color: 'white' }}>
          Success
        </button>

        <button style={{ ...baseStyle, backgroundColor: '#ffc107', color: 'black' }}>
          Warning
        </button>

        <button style={{ ...baseStyle, backgroundColor: '#dc3545', color: 'white' }}>
          Danger
        </button>

        <button style={{ ...baseStyle, backgroundColor: '#17a2b8', color: 'white' }}>
          Info
        </button>

        <button style={{ ...baseStyle, backgroundColor: '#f8f9fa', color: 'black' }}>
          Light
        </button>

        <button style={{ ...baseStyle, backgroundColor: '#343a40', color: 'white' }}>
          Dark
        </button>

        <button
          style={{
            ...baseStyle,
            backgroundColor: 'transparent',
            color: '#007bff',
            textDecoration: 'underline',
          }}
        >
          Link
        </button>
      </div>
    );
  }
}
