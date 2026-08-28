# 🛍️ NovaLuxe Commerce — Mock E-Commerce & Agentic Abandoned Cart Recovery Platform

> **Phase 1 of 8: Storefront, Telemetry Infrastructure, Cart Abandonment Detection & Admin Recovery Hub**

NovaLuxe Commerce is a modern mock e-commerce web application engineered specifically as the foundational component for an **AI-powered Agentic Abandoned Cart Recovery System**.

---

## 🚀 System Architecture

```mermaid
graph TD
    User["Customer / Browser"] -->|1. Browses & Adds Items| Store["Next.js Storefront (App Router)"]
    User -->|2. Identifies Email/Phone| CustSvc["Customer Service"]
    Store -->|3. Dispatches Events| EventSvc["Event Tracking Service"]
    Store -->|4. Persists Session & Cart| CartSvc["Cart Service"]
    
    subgraph DatabaseLayer ["Database Layer (PostgreSQL / SQLite via Prisma)"]
        CustomerDB[("Customer")]
        ProductDB[("Product (25+ Seed Items)")]
        CartDB[("Cart & CartItems")]
        OrderDB[("Order & OrderItems")]
        EventDB[("Events Telemetry")]
        RecoveryDB[("RecoveryAttempts & Conversations")]
    end
    
    CartSvc --> CartDB
    CustSvc --> CustomerDB
    EventSvc --> EventDB
    
    subgraph DetectionEngine ["Detection & Recovery Engine"]
        Detector["Abandoned Cart Detection Service"] -->|Scans Inactivity Timeout| CartDB
        Detector -->|Emits CART_ABANDONED Event| EventDB
        AdminHub["Admin & Recovery Dashboard (/admin)"] -->|Dispatches Recovery Attempt| RecoveryDB
    end

    subgraph FutureAgent ["Phase 2–8: AI Autonomous Agent (Clean API Consumers)"]
        AIAgent["AI Voice & WhatsApp Recovery Agent"]
        AIAgent -.->|Reads Cart & Customer| StoreAPIs["REST APIs (/api/cart, /api/products, /api/customers)"]
        AIAgent -.->|Logs Calls & Conversation| RecoveryAPIs["Recovery APIs (/api/recovery/*)"]
        AIAgent -.->|Applies Incentives / Resumes Checkout| CartAPIs["Cart APIs (/api/cart/[id])"]
    end
```

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Lucide Icons.
- **Backend**: Service-Oriented Next.js Route Handlers (`src/services/*` decoupled from API handlers).
- **Database & ORM**: PostgreSQL (with Docker Compose) & SQLite (zero-config local dev option) powered by Prisma ORM.
- **Telemetry**: 15+ typed behavioral event streams (`PRODUCT_VIEWED`, `PRODUCT_ADDED_TO_CART`, `CHECKOUT_STARTED`, `CART_ABANDONED`, etc.).

---

## 📦 Getting Started

### 1. Prerequisites
- **Node.js**: v18.0 or higher (v20+ recommended)
- **npm**: v9+
- *(Optional)* Docker & Docker Compose if running PostgreSQL in a container.

### 2. Installation
```bash
cd scratch/mock-ecommerce-store
npm install
```

### 3. Database Initialization & Seeding
```bash
# Push schema to database (creates dev.db SQLite by default, or PostgreSQL if configured)
npx prisma db push

# Seed 26 products across 6 categories, 5 test customers, and 5 pre-configured cart scenarios
npm run prisma:seed
```

### 4. Running the Dev Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the storefront, or [http://localhost:3000/admin](http://localhost:3000/admin) to view the Admin Recovery Dashboard.

---

## ⚙️ Environment Variables

Copy `.env.example` to `.env`:

```env
# Database Connection (SQLite default for zero-setup local dev; PostgreSQL supported)
DATABASE_URL="file:./dev.db"

# PostgreSQL URL example:
# DATABASE_URL="postgresql://postgres:postgrespassword@localhost:5432/ecommerce_recovery?schema=public"

# Inactivity threshold in minutes before active cart is marked ABANDONED
ABANDONED_CART_TIMEOUT_MINUTES=2

PORT=3000
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_STORE_NAME="NovaLuxe Commerce"
NEXT_PUBLIC_CURRENCY_SYMBOL="$"
NEXT_PUBLIC_CURRENCY_CODE="USD"
NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD=100
NEXT_PUBLIC_TAX_RATE=0.08
```

---

## 🧪 Step-by-Step Testing Walkthrough

### Scenario A: Full Customer Shopping & Order Conversion
1. Open [http://localhost:3000](http://localhost:3000).
2. Filter by category (e.g. **Electronics**).
3. Click a product to open the details page, select quantity, and click **Add to Cart**.
4. In the cart drawer or `/cart`, apply coupon code `WELCOME10` to get 10% off.
5. Click **Proceed to Checkout** (`/checkout`).
6. Enter customer name, email, phone, select simulated payment method (Credit Card, UPI, or COD), and click **Place Order**.
7. Observe order confirmation (`/orders/[id]`), cart status updated to `CONVERTED`, and `ORDER_CREATED` event in `/admin/events`.

### Scenario B: Testing Abandoned Cart Detection & AI Recovery Dispatch
1. Open [http://localhost:3000/products](http://localhost:3000/products) and add any product to your cart.
2. Click **Identify User** in the top navigation header and pick a test customer profile (e.g., *Sarah Jenkins* or *Marcus Vance*).
3. Leave the website / close the tab for 1–2 minutes (or click the **"Run Abandoned Cart Detector"** button in the Admin top bar).
4. Navigate to [http://localhost:3000/admin/carts](http://localhost:3000/admin/carts).
5. Notice your cart is now displayed with status `ABANDONED` and inactivity time elapsed.
6. Click **"Start Recovery"**, select channel (`VOICE`, `WHATSAPP`, `SMS`), enter an incentive (e.g., `SAVE15`), and click **Dispatch Recovery Request**.
7. Navigate to [http://localhost:3000/admin/recovery](http://localhost:3000/admin/recovery) to inspect the recovery attempt and simulated conversation transcript.

---

## 📡 REST API Catalog

All business logic is isolated in `src/services/*` and exposed via clean REST endpoints:

| Endpoint | Method | Description |
|---|---|---|
| `/api/products` | `GET` | List all products with category, price, search, and stock filters |
| `/api/products/:id` | `GET` | Retrieve single product details and related items |
| `/api/cart` | `GET`, `POST` | Retrieve or initialize active cart by `sessionId` / `customerId` |
| `/api/cart/:id` | `GET`, `PATCH`, `DELETE` | View, apply coupon/update status, or clear cart |
| `/api/cart/items` | `POST` | Add product to cart with quantity |
| `/api/cart/items/:id` | `PATCH`, `DELETE` | Update item quantity or remove item from cart |
| `/api/customers` | `GET`, `POST` | List customers or upsert customer contact profile |
| `/api/customers/:id` | `GET` | Get customer profile, carts, and order history |
| `/api/checkout` | `POST` | Process checkout: convert cart to order and emit events |
| `/api/orders` | `GET` | List all completed orders or filter by customer |
| `/api/orders/:id` | `GET` | Retrieve order details by ID or order number |
| `/api/events` | `GET`, `POST` | Log and query behavioral telemetry events |
| `/api/abandoned-carts` | `GET` | List all abandoned carts with customer details and metrics |
| `/api/abandoned-carts/detect`| `POST` | Trigger background scan to evaluate timeout and mark abandoned carts |
| `/api/recovery/attempts` | `GET`, `POST` | List or create omnichannel recovery attempts |
| `/api/recovery/attempts/:id` | `GET`, `PATCH` | Retrieve or update recovery attempt status and outcome |
| `/api/recovery/conversations/:id/messages` | `POST` | Append transcript message (AI agent or customer reply) |

---

## 🗺️ Phases 2–8 AI Recovery Integration Roadmap

The database schema and service boundaries are built to ensure **zero rewrite** when adding the upcoming phases:

- **Phase 2 — Autonomous Abandoned Cart Worker**: Cron/background worker periodically calling `POST /api/abandoned-carts/detect`.
- **Phase 3 — Recovery Orchestrator**: Decision engine ranking abandoned carts by value and customer intent.
- **Phase 4 — AI Agent Brain**: Autonomous LLM agent consuming `/api/products`, `/api/cart`, and `/api/customers`.
- **Phase 5 — Voice & WhatsApp Calling**: Live outbound telephony integration (Twilio / ElevenLabs / WhatsApp Business API).
- **Phase 6 — Tool Calling & Negotiation**: The AI agent applies real-time discount coupons via `PATCH /api/cart/:id` and answers product spec queries.
- **Phase 7 — Instant Checkout Resumption**: AI agent generates one-click checkout links for the customer.
- **Phase 8 — Analytics & Optimization**: Machine-learning insights on objection reasons (`PRICE_OBJECTION`, `TECHNICAL_PROBLEM`, `PRODUCT_UNAVAILABLE`).
