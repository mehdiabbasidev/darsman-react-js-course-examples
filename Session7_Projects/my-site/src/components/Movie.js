import React, { Component } from 'react'

export default class Movie extends Component {
  render() {
    const {title,poster}=this.props;
    return (
      <div>
        <p>Title : {title}</p>
        <img src={poster} alt={title} />
      </div>
    )
  }
}
