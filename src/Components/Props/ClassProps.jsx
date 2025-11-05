import React, { Component } from 'react'

export default class ClassProps extends Component {
  render() {
    console.log(this.props);
    return (
      <div>Name is {this.props.userName} and age is {this.props.age}</div>
    )
  }
}
