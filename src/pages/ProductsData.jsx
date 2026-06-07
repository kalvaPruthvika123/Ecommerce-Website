import { useState } from 'react'

function ProductData() {
  const [products, setProducts] = useState([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState("")
  const [select, setSelect] = useState("All categories")
  const [sort, setSort] = useState("Default")

  function fetchData() {
    setLoading(true)
    setError("")

    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })
      .catch(() => {
        setError("Something went wrong while fetching data")
        setLoading(false)
      })
  }

  const categories = products.map((product) => {
    return product.category
  })

  const uniqueCategories = [...new Set(categories)]

  const filteredProducts = products.filter((product) => {
    return product.title.toLowerCase().includes(search.toLowerCase())
      && (select === "All categories" || select === product.category)
  })

  const sortedProducts = [...filteredProducts]

  if (sort === "Price:low-to-high") {
    sortedProducts.sort((a, b) => a.price - b.price)
  } else if (sort === "Price:high-to-low") {
    sortedProducts.sort((a, b) => b.price - a.price)
  }

  function resetProducts() {
    setProducts([])
    setSearch("")
    setSelect("All categories")
    setSort("Default")
    setError("")
  }

  return (
    <section className="products-page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Products Data</h1>
          <p className="muted">Fetch, filter, and sort products from Fake Store API.</p>
        </div>
        <div className="actions">
          <button onClick={fetchData} disabled={loading}>{loading ? "Loading..." : "Load products"}</button>
          <button className="secondary" onClick={resetProducts}>Reset</button>
        </div>
      </div>

      <div className="toolbar">
        <input
          type="text"
          value={search}
          placeholder="Search products"
          onChange={(e) => {
            setSearch(e.target.value)
          }}
        />
        <select value={select} onChange={(e) => { setSelect(e.target.value) }}>
          <option>All categories</option>
          {uniqueCategories.map((val) => {
            return <option key={val} value={val}>{val}</option>
          })}
        </select>
        <select value={sort} onChange={(e) => { setSort(e.target.value) }}>
          <option>Default</option>
          <option>Price:low-to-high</option>
          <option>Price:high-to-low</option>
        </select>
      </div>

      <div className="status-row">
        <span>Selected: {select}</span>
        <span>Sort: {sort}</span>
        <span>Showing: {sortedProducts.length}</span>
      </div>

      {error && <p className="error-message">{error}</p>}

      {sortedProducts.length === 0 ? (
        <div className="empty-state">
          <h2>Search Products</h2>
          <p>Load products first, then use search and filters to narrow the list.</p>
        </div>
      ) : (
        <ul className="products">
          {sortedProducts.map((product) => {
            return (
              <li key={product.id} className="product-card">
                <img src={product.image} alt={product.title} />
                <div className="product-info">
                  <p className="category">{product.category}</p>
                  <h3>{product.title}</h3>
                  <p className="price">${product.price}</p>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default ProductData
