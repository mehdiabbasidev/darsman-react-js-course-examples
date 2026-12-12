import React, { Component } from "react";
import style from "../styles/style.module.css";
import movies from '../data/movies.json';
import Movie from './Movie.js';
import axios from "axios";

class AboutUs extends Component {
  constructor(props) {
    super(props);
    this.state = {
      movies: [],
    };
  }

  componentDidMount() {
    this.setState({
          movies: movies,
        }  )


    // axios
    //   .get("ttps://dl3.darsman.com/daraman-api/movihes.json")
    //   .then((response) =>  console.log( response ))
    //   // .then((response) => this.setState({ movies: response.data }))
      

  }
  render() {
    return (
      <div className={style["component-box"]}>
        <h1>AboutUs {this.props.name}</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique a
          ea sed eligendi unde aspernatur, nisi temporibus. Magni quod corporis
          aut aspernatur
        </p>
        <div>
          {
           
            this.state.movies.map((movie) => (
              <Movie key={movie.Id} title={movie.Title} poster={movie.Poster}/>
            ))
          }
        </div>
      </div>
    );
  }
}

export default AboutUs;
