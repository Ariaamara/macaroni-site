#!/usr/bin/env node

// Script rudimentale per estrarre prodotti e immagini da https://www.edoardocincotti.it/
// Genera data/products.json e scarica immagini in public/images/

const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const path = require('path')
const slugify = require('slugify')
const translate = require('@vitalets/google-translate-api')

const BASE = 'https://www.edoardocincotti.it'
const OUTPUT_JSON = path.join(__dirname, '..', 'data', 'products.json')
const IMG_DIR = path.join(__dirname, '..', 'public', 'images')

async function downloadImage(url, filename) {
  try {
    const res = await axios.get(url, { responseType: 'arraybuffer' })
    fs.writeFileSync(filename, res.data)
    return true
  } catch (e) {
    console.warn('Impossibile scaricare immagine:', url)
    return false
  }
}

async function translateText(text) {
  if (!text) return ''
  try {
    const res = await translate(text, { to: 'fr' })
    return res.text
  } catch (e) {
    console.warn('Errore traduzione:', e.message)
    return ''
  }
}

async function extract() {
  if (!fs.existsSync(path.join(__dirname, '..', 'data'))) fs.mkdirSync(path.join(__dirname, '..', 'data'))
  if (!fs.existsSync(IMG_DIR)) fs.mkdirSync(IMG_DIR, { recursive: true })

  console.log('Fetch home page:', BASE)
  const home = await axios.get(BASE).catch(e => { console.error('Errore fetching base:', e.message); process.exit(1) })
  const $ = cheerio.load(home.data)

  // Questo selettore è generico: cerca link che puntano a pagine prodotto/categoria.
  // Potrebbe essere necessario adattarlo in base al markup reale del sito.
  const links = new Set()
  $('a').each((i, el) => {
    const href = $(el).attr('href')
    if (!href) return
    if (href.includes('/prodotti') || href.includes('/catalogo') || href.match(/\.php|/)) {
      const full = href.startsWith('http') ? href : new URL(href, BASE).href
      if (full.startsWith(BASE)) links.add(full)
    }
  })

  console.log('Trovati link candidates:', links.size)

  const products = []

  for (const link of links) {
    try {
      const res = await axios.get(link)
      const $$ = cheerio.load(res.data)

      // Tentativo generico di estrarre titolo, descrizione, immagine.
      const title = $$('h1').first().text().trim() || $$('title').text().trim()
      if (!title) continue

      const description = $$('p').first().text().trim() || ''
      const imgEl = $$('img').first()
      let imgUrl = imgEl.attr('src') || ''
      if (imgUrl && !imgUrl.startsWith('http')) imgUrl = new URL(imgUrl, BASE).href

      const slug = slugify(title, { lower: true, strict: true })

      let localImg = ''
      if (imgUrl) {
        const ext = path.extname(new URL(imgUrl).pathname) || '.jpg'
        const filename = `${slug}${ext}`
        const outPath = path.join(IMG_DIR, filename)
        const ok = await downloadImage(imgUrl, outPath)
        if (ok) localImg = `/images/${filename}`
      }

      // fields generici, si possono migliorare con selettori più specifici
      const ingredients = ''
      const allergens = ''
      const weight = ''

      const fr_title = await translateText(title)
      const fr_description = await translateText(description)

      products.push({
        source_url: link,
        id: slug,
        name_it: title,
        name_fr: fr_title,
        description_it: description,
        description_fr: fr_description,
        ingredients_it: ingredients,
        ingredients_fr: '',
        allergens_it: allergens,
        allergens_fr: '',
        weight: weight,
        image: localImg
      })

      console.log('Estratto:', title)

    } catch (e) {
      console.warn('Errore estrazione pagina', link, e.message)
    }
  }

  fs.writeFileSync(OUTPUT_JSON, JSON.stringify(products, null, 2), 'utf8')
  console.log('Generato', OUTPUT_JSON, 'con', products.length, 'prodotti')
}

extract()
