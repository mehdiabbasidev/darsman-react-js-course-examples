import React, { Component } from "react";
import styled from "styled-components";

const P = styled.p`
  text-align: center;
  color: #000;
  background-color:  ${(props)=>(props.flag ? 'yellow' : 'green')};
  height: 200px;
  border-radius: 10px;
  border: 1px solid #000;
  margin: 20px;
  
`;

class StyledComp2 extends Component {
  constructor() {
    super();
    this.state = {
      flag: false,
    };
  }

  changePState=()=>{
    this.setState({
        flag:!this.state.flag,
    });
  }
  
  render() {
    return (
      <>
        <P flag={this.state.flag} >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam
          doloremque dolores fuga tempore omnis aliquid commodi sint ducimus
          enim, ratione incidunt sit maxime, harum asperiores, suscipit
          cupiditate perferendis. Sunt fuga culpa, odit labore pariatur sed
          cupiditate debitis explicabo est tenetur tempore maiores impedit iste
          ut, similique excepturi nihil possimus deserunt autem facere quis at,
          suscipit quo? Est tenetur facilis neque laudantium? Molestias esse
          labore maxime vitae pariatur, minima delectus dignissimos ratione
          voluptatem reprehenderit sapiente eveniet aperiam quaerat explicabo
          vel deleniti rerum voluptatibus amet doloremque? Perferendis,
          suscipit. Assumenda ex dolorem, vel illo illum pariatur quibusdam quae
          accusantium dolore numquam tempora natus.
        </P>

        {
            (this.state.flag ? 
                (<button onClick={this.changePState}>Hide</button>) :
                (<button onClick={this.changePState}>Show</button>)
            )
        }
        
      </>
    );
  }
}

export default StyledComp2;
