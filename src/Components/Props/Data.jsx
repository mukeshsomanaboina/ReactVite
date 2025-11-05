import React, { Component } from 'react'
import ClassProps from './ClassProps'

export default class Data extends Component {
  render() {
    return (
      <div>
        <ClassProps userName="Kaira" age={21}></ClassProps>
      </div>
    )
  }
}
