# 4-U Online Shopping Mall — e-commerce website

An online shop for **4-U Mall**, a home appliance store in Ghana. Customers can browse kettles, blenders, air fryers, fridges, TVs and more, then pay with Mobile Money or card through **Paystack**, or pay cash on delivery. Delivery covers all 16 regions of Ghana. The shop includes its own admin dashboard for products, orders and customers.

**Live shop:** https://4-umall.store

![4-U Mall home page with products and prices](docs/shop-live.jpg)

## Customer features

- **Product catalogue** with categories, search, hot deals, new arrivals and recently viewed items.
- **Cart and saved items**, kept on the customer's device between visits.
- **Checkout** with three ways to pay:
  - Paystack: Mobile Money or card, in Ghana cedis
  - Mobile Money transfer
  - cash on delivery
- **Delivery or pickup.** The delivery fee depends on the area, and areas outside the zone are confirmed on WhatsApp.
- **Order tracking** and a printable receipt for every order.
- **Graceful failure handling.** If a payment succeeds but the connection drops, the order is retried automatically. If it still can't be saved, the customer gets their Paystack reference and a WhatsApp link so the order isn't lost.
- WhatsApp chat button, FAQ, About, Contact, Privacy and Terms pages.
- Installable as an app on phones, with a service worker.

## Admin dashboard

Store staff sign in with Firebase Authentication to manage the shop:

| Page | What staff can do |
|---|---|
| Dashboard | Sales for the last 14 days and an order overview |
| Orders | View and update orders and payment status, print receipts |
| Products | Add and edit products, prices, photos and stock, with low-stock alerts |
| Customers | Customer list, with export to a spreadsheet (CSV) |
| Carts | Abandoned carts, to follow up with customers who didn't finish checkout |
| Traffic | Visitor statistics |
| Settings | Store settings |

## Built with

- **HTML, CSS and JavaScript**: no framework, single-page app.
- **Firebase Hosting, Cloud Firestore and Firebase Authentication.**
- **Paystack Inline** for Mobile Money and card payments. Only the Paystack **public** key is in the website. The secret key is never placed in front-end code.

## Project structure

```
public/
  index.html      shop, checkout and admin dashboard
  about.html      about the store
  contact.html    contact page
  privacy.html    privacy policy
  terms.html      terms and conditions
  manifest.json   app install settings
  sw.js           service worker
  sitemap.xml, robots.txt
firebase.json     hosting settings
```

## Deploy

```bash
firebase deploy --only hosting
```

---

Designed and built by **Thomas Gyasi**, [NextPlan Technologies](https://nextplan-technologies-website.web.app), for 4-U Mall.
