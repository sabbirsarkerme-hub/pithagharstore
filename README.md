# পিঠাঘর Store — README

Static e-commerce site for পিঠাঘর (Pithaghar). No server/database needed.
Orders are submitted on the website itself (checkout form). Live PHP version: php-site/ (InfinityFree).
Payment: Cash on Delivery, bKash, Nagad (manual — customer sends to 01907-034292).
Delivery: Dhaka ৳80, outside Dhaka ৳100, free when cart has only combo packs.

## Files
- `index.html` — page structure
- `styles.css` — design
- `app.js` — cart / checkout logic
- `products.js` — **সব পণ্য ও দাম এই ফাইলে** (edit prices here)
- `images/` — product photos (from pithaghar.com, Boss's own site)

## দাম বদলানো (Change a price)
1. Open `products.js`
2. Find the product, change the variant `"price": 490` to the new price, e.g. `"price": 520`
   (হাফ কেজি ও ১ কেজি একই কার্ডে — `variants`-এ দুইটা অপশন, প্রতিটার আলাদা price)
3. `oldPrice` = আগের/কাটা দাম (sale badge). না চাইলে `null` রাখুন।
4. Save + upload/commit. Done — site updates.

নতুন পণ্য: একটা `{ ... }` ব্লক কপি করে বসান, ছবি `images/` ফোল্ডারে রেখে `image: "images/নাম.jpg"` লিখুন।

## Deploy
Any static host works (GitHub Pages, Netlify, Vercel, Cloudflare Pages):
- GitHub Pages: push this `site/` folder contents to a repo → Settings → Pages → deploy from branch.
- Or drag the folder into Netlify Drop.

## Local test
`python3 -m http.server 8000` inside `site/`, open http://localhost:8000
