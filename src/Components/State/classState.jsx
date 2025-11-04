import React from 'react';

class ClassState extends React.Component{
    constructor(){
        super();
        this.state = 
        {
            userName : "sky",
            count: 0,
        };
    }
    render(){
        return (
            <>
            <h1>count {this.state.count}</h1>
            <button onClick={()=>this.setState({count:this.state.count+1})}>Inc</button>
            <button onClick={()=>this.setState({count:this.state.count-1})}>Dec</button>

            </>
        );
    }
}

export default ClassState;