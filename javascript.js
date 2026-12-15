:root {
  --gold: #b38a4a;
  --dark: #1c1a16;
  --cream: #f8f5ef;
  --white: #fff;
  --muted: #89837a;
  --line: #e9e2d7;
  --red: #a33e43;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: "DM Sans", sans-serif;
  background: var(--white);
  color: var(--dark);
}

button, input, select {
  font: inherit;
}

button {
  cursor: pointer;
}

a {
  text-decoration: none;
  color: inherit;
}

.announcement {
  background: var(--dark);
  color: #e8d3ae;
  text-align: center;
  padding: 11px;
  font-size: 9px;
  letter-spacing: 2px;
}

.header {
  height: 85px;
  padding: 0 7%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 15;
  background: white;
  border-bottom: 1px solid var(--line);
}

.logo {
  font-family: "Playfair Display", serif;
  font-size: 34px;
  font-weight: 600;
  letter-spacing: 3px;
}

.logo span {
  color: var(--gold);
}

.header nav {
  display: flex;
  gap: 30px;
}

.header nav a {
  font-size: 11px;
  letter-spacing: 1px;
  transition: color .2s;
}

.header nav a:hover {
  color: var(--gold);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.header-icon {
  background: none;
  border: none;
  font-size: 21px;
}

.header-icon span {
  font-size: 11px;
}

.cart-button {
  background: var(--dark);
  color: white;
  border: none;
  padding: 13px 18px;
  font-size: 11px;
  letter-spacing: 1px;
}

.cart-button:hover {
  background: var(--gold);
}

.mobile-menu {
  display: none;
  background: none;
  border: none;
  font-size: 22px;
}

.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 590px;
  background: var(--cream);
}

.hero-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: 70px 12%;
}

.eyebrow {
  display: block;
  color: var(--gold);
  font-size: 10px;
  letter-spacing: 3px;
  font-weight: 700;
  margin-bottom: 19px;
}

.hero h1 {
  font-family: "Playfair Display", serif;
  font-size: clamp(48px, 6vw, 78px);
  line-height: 1.08;
  font-weight: 500;
}

.hero h1 em,
.section-heading h2 em,
.christmas-content h2 em {
  color: var(--gold);
  font-weight: 400;
}

.hero-content p {
  max-width: 360px;
  font-size: 13px;
  line-height: 1.9;
  color: var(--muted);
  margin: 25px 0 30px;
}

.main-button {
  display: inline-block;
  background: var(--dark);
  color: white;
  padding: 16px 25px;
  font-size: 10px;
  letter-spacing: 1.5px;
  transition: .25s;
}

.main-button:hover {
  background: var(--gold);
}

.hero-image {
  min-height: 590px;
  overflow: hidden;
}

.hero-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.brand-strip {
  display: flex;
  align-items: center;
  justify-content: space-around;
  flex-wrap: wrap;
  gap: 25px;
  padding: 40px 5%;
  border-bottom: 1px solid var(--line);
}

.brand-strip span {
  color: var(--muted);
  font-size: 9px;
  letter-spacing: 2px;
}

.brand-strip div {
  font-family: "Playfair Display", serif;
  font-size: 20px;
  letter-spacing: 2px;
}

.section {
  padding: 90px 7%;
}

.section-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 38px;
}

.section-heading h2,
.christmas-content h2,
.newsletter h2 {
  font-family: "Playfair Display", serif;
  font-size: clamp(35px, 4vw, 52px);
  font-weight: 500;
}

.section-heading p {
  color: var(--muted);
  font-size: 12px;
  margin-top: 12px;
}

.product-total {
  color: var(--muted);
  font-size: 10px;
  letter-spacing: 2px;
}

.toolbar {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 12px;
  margin-bottom: 35px;
}

.toolbar input,
.toolbar select {
  width: 100%;
  background: var(--cream);
  border: 1px solid var(--line);
  padding: 14px;
  font-size: 11px;
  outline: none;
}

.toolbar input:focus,
.toolbar select:focus {
  border-color: var(--gold);
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 35px 20px;
}

.product-card {
  min-width: 0;
  background: white;
  animation: fadeIn .35s ease;
}

.product-image {
  position: relative;
  height: 290px;
  overflow: hidden;
  background: var(--cream);
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .5s;
}

.product-card:hover .product-image img {
  transform: scale(1.06);
}

.product-badge {
  position: absolute;
  left: 12px;
  top: 12px;
  background: white;
  padding: 8px 10px;
  font-size: 9px;
  letter-spacing: 1px;
}

.favorite-button {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 38px;
  height: 38px;
  background: white;
  border: none;
  border-radius: 50%;
  font-size: 22px;
  color: var(--dark);
}

.favorite-button.active {
  color: var(--red);
}

.product-info {
  padding: 17px 3px;
}

.product-brand {
  color: var(--gold);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 2px;
}

.product-name {
  font-family: "Playfair Display", serif;
  font-size: 18px;
  font-weight: 500;
  margin: 9px 0;
}

.product-category {
  color: var(--muted);
  font-size: 10px;
}

.product-bottom {
  margin-top: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.product-price {
  font-weight: 700;
  font-size: 13px;
}

.add-button {
  background: var(--dark);
  color: white;
  border: none;
  padding: 12px 13px;
  font-size: 9px;
  letter-spacing: 1px;
  transition: .2s;
}

.add-button:hover {
  background: var(--gold);
}

.empty-message {
  color: var(--muted);
  font-size: 13px;
  text-align: center;
  padding: 35px 10px;
}

.empty-message[hidden] {
  display: none;
}

.christmas-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: #f0e9df;
  min-height: 440px;
}

.christmas-image {
  min-height: 440px;
}

.christmas-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.christmas-content {
  padding: 65px 12%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
}

.christmas-content h2 {
  line-height: 1.2;
}

.christmas-content p {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.8;
  margin: 20px 0 28px;
  max-width: 350px;
}

.favorites-section {
  background: white;
}

.newsletter {
  background: var(--cream);
  text-align: center;
  padding: 85px 20px;
}

.newsletter h2 {
  margin-bottom: 15px;
}

.newsletter p {
  font-size: 12px;
  color: var(--muted);
  margin-bottom: 28px;
}

footer {
  background: var(--dark);
  color: white;
  text-align: center;
  padding: 45px 20px;
}

footer p {
  color: #bbb4a9;
  font-size: 12px;
  margin: 12px 0 20px;
}

.footer-links {
  display: flex;
  justify-content: center;
  gap: 25px;
  margin-bottom: 25px;
}

.footer-links a {
  color: #d3c9ba;
  font-size: 11px;
}

footer small {
  color: #8b847a;
  font-size: 10px;
}

/* CART */

.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.55);
  z-index: 40;
  display: none;
}

.overlay.show {
  display: block;
}

.cart-panel {
  position: fixed;
  top: 0;
  right: -500px;
  z-index: 50;
  width: min(450px, 100%);
  height: 100vh;
  background: white;
  padding: 25px;
  display: flex;
  flex-direction: column;
  transition: right .35s ease;
}

.cart-panel.open {
  right: 0;
}

.cart-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--line);
}

.cart-heading .eyebrow {
  margin-bottom: 7px;
}

.cart-heading h2 {
  font-family: "Playfair Display", serif;
  font-size: 27px;
  font-weight: 500;
}

.cart-heading h2 span {
  color: var(--muted);
  font-size: 13px;
}

.close-button {
  border: none;
  background: none;
  font-size: 30px;
}

.cart-items {
  flex: 1;
  overflow-y: auto;
  padding: 15px 0;
}

.cart-item {
  display: grid;
  grid-template-columns: 78px 1fr;
  gap: 13px;
  padding: 15px 0;
  border-bottom: 1px solid var(--line);
}

.cart-item img {
  width: 78px;
  height: 90px;
  object-fit: cover;
}

.cart-item h3 {
  font-family: "Playfair Display", serif;
  font-size: 15px;
  font-weight: 500;
}

.cart-item p {
  color: var(--gold);
  font-size: 12px;
  margin: 7px 0;
  font-weight: 700;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.quantity-controls button {
  background: white;
  border: 1px solid var(--line);
  width: 25px;
  height: 25px;
}

.remove-button {
  border: none;
  background: none;
  color: var(--red);
  font-size: 10px;
  margin-top: 8px;
}

.cart-bottom {
  border-top: 1px solid var(--line);
  padding-top: 20px;
}

.cart-total {
  display: flex;
  justify-content: space-between;
  margin-bottom: 18px;
}

.cart-total strong {
  color: var(--gold);
  font-size: 17px;
}

.checkout-button {
  width: 100%;
  background: var(--dark);
  color: white;
  border: none;
  padding: 17px;
  font-size: 10px;
  letter-spacing: 1.5px;
}

.checkout-button:hover {
  background: var(--gold);
}

.cart-note {
  text-align: center;
  color: var(--muted);
  font-size: 10px;
  margin-top: 12px;
}

.toast {
  position: fixed;
  bottom: 25px;
  left: 50%;
  transform: translate(-50%, 100px);
  background: var(--dark);
  color: white;
  padding: 14px 22px;
  font-size: 12px;
  z-index: 100;
  transition: .3s;
}

.toast.show {
  transform: translate(-50%, 0);
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* TABLETS */

@media(max-width: 1000px) {
  .product-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .header {
    padding: 0 4%;
  }

  .header nav {
    gap: 15px;
  }
}

/* MOBILE */

@media(max-width: 700px) {
  .header {
    height: auto;
    min-height: 72px;
    padding: 13px 5%;
    flex-wrap: wrap;
  }

  .logo {
    font-size: 27px;
  }

  .mobile-menu {
    display: block;
    order: 3;
  }

  .header nav {
    display: none;
    width: 100%;
    order: 4;
    flex-direction: column;
    padding: 15px 0;
    gap: 18px;
  }

  .header nav.open {
    display: flex;
  }

  .hero {
    grid-template-columns: 1fr;
  }

  .hero-content {
    padding: 65px 8%;
  }

  .hero-image {
    min-height: 350px;
  }

  .brand-strip {
    gap: 20px;
  }

  .brand-strip div {
    font-size: 15px;
  }

  .section {
    padding: 65px 5%;
  }

  .toolbar {
    grid-template-columns: 1fr 1fr;
  }

  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 25px 12px;
  }

  .product-image {
    height: 220px;
  }

  .product-name {
    font-size: 16px;
  }

  .product-bottom {
    flex-direction: column;
    align-items: stretch;
  }

  .add-button {
    width: 100%;
  }

  .christmas-section {
    grid-template-columns: 1fr;
  }

  .christmas-image {
    min-height: 300px;
  }

  .christmas-content {
    padding: 55px 8%;
  }

  .section-heading {
    align-items: flex-start;
    gap: 15px;
  }

  .product-total {
    margin-top: 10px;
  }
}

@media(max-width: 380px) {
  .product-image {
    height: 175px;
  }

  .toolbar {
    grid-template-columns: 1fr;
  }

  .header-actions {
    gap: 10px;
  }

  .product-name {
    font-size: 14px;
  }
}

/* CHRISTMAS SIDE DECORATIONS */

.christmas-decor {
  position: fixed;
  top: 0;
  bottom: 0;
  width: 65px;
  z-index: 14;
  pointer-events: none;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  font-size: 25px;
  opacity: 0.8;
}

.christmas-left {
  left: 5px;
}

.christmas-right {
  right: 5px;
}

.christmas-decor span {
  animation: christmasFloat 3s ease-in-out infinite;
}

.christmas-decor span:nth-child(even) {
  animation-delay: 1.5s;
}

@keyframes christmasFloat {
  0%, 100% {
    transform: translateY(0) rotate(-8deg);
  }

  50% {
    transform: translateY(-12px) rotate(8deg);
  }
}

@media(max-width: 700px) {
  .christmas-decor {
    width: 25px;
    font-size: 16px;
    opacity: 0.6;
  }

  .christmas-left {
    left: 1px;
  }

  .christmas-right {
    right: 1px;
  }
}

