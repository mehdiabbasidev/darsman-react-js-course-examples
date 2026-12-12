import React, { Component } from 'react'
import FTest from './components/FTest3';

class App1 extends Component {
    render() { 
        return (
            <>
                <FTest name="mehdi" family="abbasi" age="44">Lorem ipsum dolor sit.</FTest>
                <FTest name="ali" family="rezaie" age="23">Lorem ipsum dolor sit amet.</FTest>
                <FTest name="reza" family="ahmadi" age="55">Lorem ipsum dolor sit, amet consectetur adipisicing elit.</FTest>
            </>
        );
    }
}
 
export default App1;