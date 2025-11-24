# Macaroni Site - Catalogo (Next.js)

Sito catalogo per Macaroni (macaronis.fr) — scaffold iniziale.

Contenuto consegnato in questo commit:
- Scaffold Next.js + Tailwind (minimal)
- Script di estrazione: scripts/extract.js (scarica testi e immagini da edoardocincotti.it e genera data/products.json)
- Traduzione automatica IT -> FR (usando @vitalets/google-translate-api) inclusa nello script di estrazione
- Pagina elenco prodotti e pagina prodotto statica (SSG)
- PAUSA.md con stato progetto

Prerequisiti
- Node.js 18+

Installazione e sviluppo
1. git clone git@github.com:Ariaamara/macaroni-site.git
2. cd macaroni-site
3. npm install
4. npm run dev

Script utili
- npm run extract  # esegue scripts/extract.js: estrae prodotti e immagini dal sito e crea data/products.json
- npm run build
- npm run start

Note importanti
- Lo script di estrazione tenta di analizzare le pagine del sito https://www.edoardocincotti.it/ e scaricare le immagini. Potrebbe essere necessario adattare i selettori HTML se il sito cambia struttura.
- La traduzione in francese è automatica: le frasi tradotte vanno revisionate da un madrelingua per garantire qualità.
- Non ho incluso il PDF originale per tua richiesta.

Prossimi passi suggeriti
- Eseguire `npm run extract` per popolare data/products.json e scaricare le immagini in public/images
- Verificare e revisionare le traduzioni FR
- Preparare deploy su Vercel e collegare il dominio macaronis.fr

Se vuoi, posso procedere con il deploy demo su Vercel e aiutarti a collegare il dominio.
