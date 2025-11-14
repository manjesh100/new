import React, { Component } from "react";
import NewsItem from "./NewsItem";
import Spinner from "./Spinner";
import PropTypes from "prop-types";

export class News extends Component {
  static defaultProps = {
    country: "us",
    category: "general",
  };
  static propTypes = {
    country: PropTypes.string,
    category: PropTypes.string,
  };

  constructor(props) {
    super(props);
    this.state = {
      APIData: [],
      currentPage: 1,
      resultsPerPage: 6,
      loading: false,
    };
    document.title = `${this.props.category.charAt(0).toUpperCase()}${this.props.category.slice(1)}`;

  }
  async componentDidMount() {
    try {
      const { country, category } = this.props;
      let url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=c29ab14bba914a28aee2446e3bdabbcb`;
      this.setState({ loading: true });
      let data = await fetch(url);
      let parseData = await data.json();
      this.setState({ loading: false });
      console.log(parseData);
      this.setState({ APIData: parseData.articles });
    } catch (error) {
      console.log(error);
      this.setState({ loading: false });
    }
  }

  handleNextPage = () => {
    const { currentPage, APIData, resultsPerPage } = this.state;
    const totalPages = Math.ceil(APIData.length / resultsPerPage);
    if (currentPage < totalPages) {
      this.setState({ currentPage: currentPage + 1 });
    }
  };

  handlePreviousPage = () => {
    const { currentPage } = this.state;
    if (currentPage > 1) {
      this.setState({ currentPage: currentPage - 1 });
    }
  };
  render() {
    const { APIData, currentPage, resultsPerPage } = this.state;
    const startIndex = (currentPage - 1) * resultsPerPage;
    const endIndex = startIndex + resultsPerPage;
    const currentResults = APIData.slice(startIndex, endIndex);
    return (
      <div className="container my-3">
        <h1 className="tex-center">New Top Heading On {`${this.props.category.charAt(0).toUpperCase()}${this.props.category.slice(1)}`}</h1>
        {this.state.loading && <Spinner />}

        <div className="row">
          {currentResults.map((dataObject, index) => (
            <div className="col-md-4" key={index}>
              <NewsItem
                title={dataObject.title}
                Description={dataObject.description}
                newsURL={dataObject.url}
                imgURL={
                  dataObject.urlToImage || "https://via.placeholder.com/150"
                }
                author={dataObject.author}
                date={dataObject.publishedAt}
                source={dataObject.source.name}
              />
            </div>
          ))}
        </div>
        <div className="row">
          <nav aria-label="Page navigation example">
            <ul className="pagination justify-content-center">
              <li className="page-item">
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={currentPage === 1}
                  onClick={this.handlePreviousPage}
                >
                  Previous
                </button>
              </li>
              <li className="page-item">
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={
                    currentPage >= Math.ceil(APIData.length / resultsPerPage)
                  }
                  onClick={this.handleNextPage}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    );
  }
}

export default News;
