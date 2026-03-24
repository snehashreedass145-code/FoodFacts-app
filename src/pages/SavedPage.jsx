function SavedPage({ savedItems, dispatch }) {
  if (savedItems.length === 0) {
    return <h2>No saved items yet</h2>
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Saved Items</h2>

      {savedItems.map(item => (
        <div
          key={item.code}
          style={{
            border: '1px solid gray',
            margin: '10px',
            padding: '10px'
          }}
        >
          <h3>{item.product_name}</h3>
          <p>{item.brands}</p>

          {item.image_front_url && (
            <img
              src={item.image_front_url}
              alt={item.product_name}
              width="100"
            />
          )}

          <br />

          <button
            onClick={() =>
              dispatch({ type: 'REMOVE', code: item.code })
            }
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  )
}

export default SavedPage