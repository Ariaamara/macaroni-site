import fs from 'fs'
import path from 'path'
import Link from 'next/link'
import ProductCard from '../components/ProductCard'

export async function getStaticProps() {
  const file = path.join(process.cwd(), 'data', 'products.json')
  const raw = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : []
  return { props: { products: raw } }
}

export default function Home({ products }) {
  return (
    <main className="p-8">
      <h1>Catalogo prodotti</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: '1rem' }}>
        {products.map(p => (
          <Link key={p.id} href={`/prodotti/${p.id}`}>
            <a><ProductCard product={p} /></a>
          </Link>
        ))}
      </div>
    </main>
  )
}
