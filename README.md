# Site Khata

Contractor ke site-wise hisab ka app. Do app: `contractor/` (malik, manager, staff) aur `admin/` (super admin). Dono `shared/db.js` se same data padhte hain, isliye ek me badlav doosre me turant dikhta hai.

## GitHub par chalane ke liye
1. Naya repo banayein aur is poore folder ki files upload karein.
2. Repo Settings > Pages > Branch: `main`, folder: `/ (root)` > Save.
3. Kuch der me `https://<username>.github.io/<repo>/` par site khulegi.

## Demo login (password sab ka 1234)
- Malik: owner@sharma.in
- Manager: anil@sharma.in
- Staff: pooja@sharma.in (deepak@sharma.in block hai)
- Admin: admin@sitekhata.in / admin123

## Sync kaise kaam karta hai (abhi)
Data browser ke localStorage me rehta hai. Same browser ke alag tab me admin aur contractor kholne par sync dikhta hai. Alag phone ya computer ke beech sync ke liye Firebase chahiye (neeche).

## Aage ka kaam
- `shared/db.js` ke get/set/on ko Firestore se badalna (security rules pehle wali `firestore.rules`).
- Photo/bill/vault file R2 par, Cloudflare Worker ke signed link se.
- Password ko plain text me na rakhkar Firebase Authentication se login.
