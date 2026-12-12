import React from "react";
class ErrorBoundary extends React.Component{
    constructor(props){
        super(props);
        this.state={
            error:null,
            errorMessage:null
        }
    }

    componentDidCatch(error,errorInfo){
        this.setState({
            error:error,
            errorMessage:errorInfo
        })
    }
    
    render(){
        if(this.state.error){
            return <h2 style={{color:"red"}}>احتمالا خطایی رخ داده</h2>
        }
        return this.props.children
    }
}

export default ErrorBoundary;