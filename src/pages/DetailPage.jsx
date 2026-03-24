import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

function DetailPage({ savedItems, dispatch }) {
  const { barcode } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
        )

        setProduct(response.data.product)
      } catch (err) {
        setError('Failed to load product')
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [barcode])

  if (loading) return <p>Loading product...</p>
  if (error) return <p>{error}</p>
  if (!product) return <p>No product found</p>

  // check if already saved
  const isSaved = savedItems.find(item => item.code === product.code)

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={() => navigate(-1)}>← Back</button>

      <h2>{product.product_name}</h2>
      <p>{product.brands}</p>

      {product.image_front_url && (
        <img
          src={product.image_front_url}
          alt={product.product_name}
          width="200"
        />
      )}

      <h3>Nutrition (per 100g)</h3>
      <ul>
        <li>Energy: {product.nutriments?.energy || 'N/A'}</li>
        <li>Fat: {product.nutriments?.fat || 'N/A'}</li>
        <li>Carbs: {product.nutriments?.carbohydrates || 'N/A'}</li>
        <li>Protein: {product.nutriments?.proteins || 'N/A'}</li>
        <li>Sugar: {product.nutriments?.sugars || 'N/A'}</li>
        <li>Salt: {product.nutriments?.salt || 'N/A'}</li>
      </ul>

      {/* SAVE / REMOVE BUTTON */}
      {!isSaved ? (
        <button
          onClick={() => dispatch({ type: 'ADD', product })}
          style={{ marginTop: '10px' }}
        >
          Save to My List
        </button>
      ) : (
        <button
          onClick={() =>
            dispatch({ type: 'REMOVE', code: product.code })
          }
          style={{ marginTop: '10px' }}
        >
          Remove from Saved
        </button>
      )}
    </div>
  )
}

export default DetailPage