import fs from 'fs'
import path from 'path'

export async function getStaticPaths() {
  const file = path.join(process.cwd(), 'data', 'products.json')
  const raw = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : []
  const paths = raw.map(p => ({ params: { slug: p.id } }))
  return { paths, fallback: false }
}

export async function getStaticProps({ params }) {
  const file = path.join(process.cwd(), 'data', 'products.json')
  const raw = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : []
  const product = raw.find(p => p.id === params.slug) || null
  return { props: { product } }
}

export default function ProductPage({ product }) {
  if (!product) return <div>Prodotto non trovato</div>
  return (
    <main style={{ padding: '2rem' }}>
      <h1>{product.name_it}</h1>
      <img src={product.image} alt={product.name_it} style={{ maxWidth: 300 }} />
      <h2>Descrizione (IT)</h2>
      <p>{product.description_it}</p>
      <h2>Description (FR)</h2>
      <p>{product.description_fr}</p>
    </main>
  )
}
