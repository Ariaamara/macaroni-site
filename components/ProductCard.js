export default function ProductCard({ product }) {
  return (
    <div style={{ border: '1px solid #ddd', padding: '0.5rem', borderRadius: 8 }}>
      {product.image ? <img src={product.image} alt={product.name_it} style={{ width: '100%', height: 150, objectFit: 'cover' }} /> : <div style={{ height: 150, background: '#f3f3f3' }} />}
      <h3>{product.name_it}</h3>
      <p style={{ fontSize: 14, color: '#666' }}>{product.description_it?.slice(0, 120)}</p>
    </div>
  )
}
