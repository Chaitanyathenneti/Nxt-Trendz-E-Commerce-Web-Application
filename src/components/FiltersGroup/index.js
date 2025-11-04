import './index.css'

const FiltersGroup = props => {
  const {
    categoryOptions,
    ratingsList,
    changeCategory,
    changeRating,
    changeSearchInput,
    clearFilters,
  } = props

  const category = categoryId => {
    changeCategory(categoryId)
  }

  const rating = ratingId => {
    changeRating(ratingId)
  }

  const clear = () => {
    clearFilters()
  }

  return (
    <div className="filters-group-container">
      <div className="search-container">
        <form
          onSubmit={e => {
            e.preventDefault()
            changeSearchInput(e.target.elements.searchInput.value)
          }}
        >
          <input
            type="search"
            id="searchInput"
            name="searchInput"
            placeholder="Search"
          />
        </form>
      </div>

      <h1 className="filter-head">Category</h1>
      <ul className="category-list">
        {categoryOptions.map(item => (
          <li key={item.categoryId}>
            <p
              className="button"
              type="button"
              onClick={() => category(item.categoryId)}
            >
              {item.name}
            </p>
          </li>
        ))}
      </ul>

      <ul className="ratings-list">
        {ratingsList.map(rate => (
          <li key={rate.ratingId}>
            <button
              className="button"
              type="button"
              onClick={() => rating(rate.ratingId)}
            >
              <img
                src={rate.imageUrl}
                className="rating-image"
                alt={`rating ${rate.ratingId}`}
              />
            </button>
          </li>
        ))}
      </ul>

      <button className="clear-button" type="button" onClick={clear}>
        Clear Filters
      </button>
    </div>
  )
}

export default FiltersGroup
