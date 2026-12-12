import React, { Component } from 'react';
import bf1 from "../images/bf1.jpg";
import bf2 from "../images/bf2.jpg";
import bf3 from "../images/bf3.jpg";


class Comp6 extends Component {
    render() {
        const imgStyle={
            margin:"10px"
        }
        return (
            <div>
                <img src={bf1} alt="bf" style={imgStyle}/>
                <img src={bf2} alt="bf" style={imgStyle}/>
                <img src={bf3} alt="bf" style={imgStyle}/>
            </div>
        );
    }
}
 
export default Comp6;