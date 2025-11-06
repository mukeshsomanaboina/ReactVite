import React from 'react'

const FunctionProps = (props) => {
  console.log(props)
  return (
    <>
     <h1>name is {props.userName} and age is {props.age}</h1>
    </>
  )
}

export default FunctionProps;