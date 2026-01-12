import Product from '../components/product';
import Button from '../components/button';

function Shop({ products, filters, setFilters, onApplyFilters }) {
  return (
    <div className="flex flex-col h-full">
      <form onSubmit={onApplyFilters} className="filters-form">
        <div className="flex-1">
          <label className="text-xs block mb-1 text-gray-700">Name</label>
          <input
            value={filters.name}
            onChange={(e) => setFilters((prev) => ({ ...prev, name: e.target.value }))}
            className="filter-input"
            placeholder="Search by name..."
          />
        </div>
        <div className="flex-1">
          <label className="text-xs block mb-1 text-gray-700">Sort by</label>
          <select
            value={filters.sortBy}
            onChange={(e) => setFilters((prev) => ({ ...prev, sortBy: e.target.value }))}
            className="filter-select"
          >
            <option value="-created">Newest</option>
            <option value="created">Oldest</option>
            <option value="price">Price ascending</option>
            <option value="-price">Price descending</option>
          </select>
        </div>
        <Button type="submit" className="text-sm">
          Apply
        </Button>
      </form>

      <div className="products-grid">
        {products.map((product) => (
          <Product key={product.id} data={product} />
        ))}
      </div>
    </div>
  );
}

export default Shop;