import React, { Component } from 'react'

export class NewsItem extends Component {

  render() {
   let {title, Description, imgURL, newsURL, author,date,source} = this.props;

    return (
    <div>                
                 
         <div className="news-card card shadow-sm border-0">
  <div className="position-relative">
    <img
      src={
        imgURL ||
        "https://img.freepik.com/free-vector/mass-media-design-concept_98292-7567.jpg"
      }
      className="card-img-top news-img"
      alt="News"
    />
    <span className="badge bg-danger position-absolute top-0 end-0 m-2 px-2 py-1">
      {source}
    </span>
  </div>

  <div className="card-body">
    <h5 className="card-title text-dark fw-semibold">{title}</h5>
    <p className="card-text text-muted small">{Description}</p>

    <p className="text-secondary small mb-3">
      By <span className="fw-semibold">{author || "Unknown"}</span> <br />
      <small>{new Date(date).toGMTString()}</small>
    </p>

    <a
      href={newsURL}
      className="btn btn-outline-primary btn-sm rounded-pill"
      target="_blank"
      rel="noopener noreferrer"
    >
      Read More →
    </a>
  </div>
</div>

    </div>
     
    
    )
  }
}

export default NewsItem