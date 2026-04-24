# Yue Jewellery

## App Concept

Yue Jewellery is a cross-platform mobile jewellery catalogue app where users can browse, add, and manage a collection of rings, necklaces, bracelets, and earrings — with category filtering, price filtering, sorting, and switchable list/grid views.

---

## TypeScript Interface

```typescript
enum Category {
  Ring = "ring",
  Necklace = "necklace",
  Bracelet = "bracelet",
  Earring = "earring",
}

interface JewelleryItem {
  id: number;
  title: string;
  category: Category;
  description: string;
  price: number;
  photo: string;
}

interface Favourite {
  id: number;
  userId: string;
  jewelleryId: number;
}

interface UserPreference {
  userId: string;
  preferredCurrency: string;
}
```

---

## UI Sketches

![Wireframe](wireframe.png)

**Row 1 — Home Screen Views:**

- **List View (filtered):** Products displayed as horizontal rows in a FlatList. The "ring" chip is selected, filtering to show only rings. Each row shows a thumbnail, title, price, and favourite toggle.
- **Card View (home):** All products shown in a 2-column grid with image-focused cards. The "All" chip is selected, displaying every item. Each card has a favourite toggle.
- **Product Detail (admin):** Tapping an item pushes the detail screen onto the stack, showing full-size image, title, description, category, price, with Edit and Delete actions.
- **Product Detail (user):** Same screen but only shows Add/Remove Favourite button. Edit and Delete are hidden.

**Row 2 — CRUD & Favourites:**

- **Create Product:** Presented as a modal with inputs for title, category (dropdown), price, and description.
- **Edit Product:** Pushed onto the stack with pre-filled inputs. Admin only.
- **Favourites Tab:** Protected route. Displays current user's saved items. Tapping an item navigates to Product Detail.

**Row 3 — Auth & Profile:**

- **Login Screen:** Email and password inputs with Login button and link to Register.
- **Register Screen:** Email and password inputs with Register button.
- **Profile Tab (logged out):** Shows Login and Register buttons.
- **Profile Tab (logged in):** Shows currency picker (CAD / CNY / USD / EUR / GBP / JPY / KRW) and Logout button.

---

## Route Plan

### Main Routes (Tabs)

| Route                | Screen                                               |
| -------------------- | ---------------------------------------------------- |
| `/`                  | Root (redirects to /home)                            |
| `/(tabs)/home`       | Product catalogue with filter, sort, and view toggle |
| `/(tabs)/favourites` | Favourite items (protected — login required)         |
| `/(tabs)/profile`    | Profile, currency picker, login/logout               |

### Item-level Routes (Stack)

| Route              | Screen                                             |
| ------------------ | -------------------------------------------------- |
| `/home/[id]`       | Product detail (pushed onto stack)                 |
| `/home/[id]/edit`  | Edit product (pushed onto stack)                   |
| `/favourites/[id]` | Product detail from favourites (pushed onto stack) |

### Other Routes

| Route          | Screen                                  |
| -------------- | --------------------------------------- |
| `/home/create` | Create new product (presented as modal) |

### Auth Routes

| Route       | Screen          |
| ----------- | --------------- |
| `/login`    | Login screen    |
| `/register` | Register screen |

---

## State Diagram

```mermaid
stateDiagram-v2
    [*] --> CheckSession

    CheckSession --> Home : session exists
    CheckSession --> Login : no session

    Login --> Home : login success
    Login --> Register : tap register

    Register --> Login : register success / cancel

    Home --> ProductDetail : tap item
    Home --> CreateProduct : tap + button (admin only)
    Home --> Favourites : tab button (login required)
    Home --> Profile : tab button

    ProductDetail --> Home : back
    ProductDetail --> EditProduct : tap edit (admin only)
    ProductDetail --> DeleteAlert : tap delete (admin only)
    ProductDetail --> Favourites : add/remove favourite (login required)

    EditProduct --> ProductDetail : save / cancel
    CreateProduct --> Home : save / cancel
    DeleteAlert --> Home : confirm
    DeleteAlert --> ProductDetail : cancel

    Favourites --> Login : not logged in
    Favourites --> FavProductDetail : tap item
    FavProductDetail --> Favourites : back

    Profile --> Login : tap login
    Profile --> Register : tap register
    Profile --> Home : logout
```

---

## Component List

| Component        | Description                                                                              |
| ---------------- | ---------------------------------------------------------------------------------------- |
| `Header`         | Yue logo and app title                                                                   |
| `SortButtons`    | Dropdown for sort options (Default / Price ↑ / Price ↓)                                  |
| `ViewToggle`     | Button to switch between list view and card view                                         |
| `FilterButtons`  | Horizontal chips to filter by category                                                   |
| `ItemCard`       | Single product card for card view                                                        |
| `ItemList`       | Single product row for list view                                                         |
| `CardView`       | FlatList container with 2-column grid                                                    |
| `ListView`       | FlatList container with single column                                                    |
| `ProductDetail`  | Full detail screen — shows Edit/Delete for admin, Add/Remove Favourite for regular users |
| `CreateProduct`  | Modal form to add a new item — admin only                                                |
| `EditProduct`    | Form screen to edit an existing item — admin only                                        |
| `CurrencyPicker` | Dropdown in Profile tab to select preferred display currency                             |
| `AuthGuard`      | Redirects to Login if user tries to access a protected route without a session           |
|                  |

---

## Filter Options

### Category Filter

Horizontal chips — select one at a time:

- **All** (home)
- Ring
- Earring
- Bracelet
- Necklace

### Price Filter

Preset price ranges:

- Under $50
- $50 – $100
- $100 – $200
- Over $200

### Sort

- Price: Low → High
- Price: High → Low

### View Toggle

- List View (compact rows)
- Grid View (2-column cards)

## Data Architecture Plan

### SQLite Schema

```sql
-- Public catalogue, maintained by admin
CREATE TABLE IF NOT EXISTS jewellery_items (
id INTEGER PRIMARY KEY AUTOINCREMENT,
name TEXT NOT NULL,
category TEXT NOT NULL,
description TEXT,
price REAL NOT NULL,
photo TEXT,
created_at INTEGER NOT NULL
);

-- Exchange rate cache (public, shared across all users)
CREATE TABLE IF NOT EXISTS exchange_rate_cache (
id INTEGER PRIMARY KEY,
from_currency TEXT NOT NULL, -- base currency, e.g 'CAD'
to_currency TEXT NOT NULL, -- target currency, e.g 'CNY', 'USD', 'EUR'
rate REAL NOT NULL,
cached_at INTEGER NOT NULL -- Unix timestamp, expires after 24 hours
);

-- Per-user favourites (many-to-many)
-- One user can favourite many items
-- One item can be favourited by many users
CREATE TABLE IF NOT EXISTS favourites (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  jewellery_id INTEGER NOT NULL,
  FOREIGN KEY (jewellery_id) REFERENCES jewellery_items(id)
);

-- Per-user settings
CREATE TABLE IF NOT EXISTS user_preferences (
  user_id TEXT PRIMARY KEY,
  preferred_currency TEXT DEFAULT 'CAD'
);
```

### API Integration Plan

|                      | Details                                                     |
| -------------------- | ----------------------------------------------------------- |
| **API endpoint**     | `https://api.exchangerate-api.com/v4/latest/CAD`            |
| **Data fetched**     | CAD to CNY, USD, EUR, GBP, JPY, KRW                         |
| **Cache strategy**   | 24-hour TTL, re-fetch if `cached_at` is older than 24 hours |
| **Offline behavior** | Display last cached rates with offline banner               |

---

## Big Feature — Currency Preference

Users can select their preferred display currency from the Profile tab (CAD, CNY, USD, EUR, GBP, JPY, KRW). All jewellery prices are converted and displayed in the selected currency using cached exchange rates. The preference is saved to `user_preferences` and restored on next login.

This builds directly on the exchange rate API and 24-hour caching already implemented in Assignment 3.

## Authentication Flow

- App starts → check Supabase session
- No session → redirect to Login
- Session exists → go to Home
- Admin account has `role: 'admin'` in Supabase `user_metadata` → CRUD buttons visible
- Regular users → Favourite CRUD only
- Logout → clear session → redirect to Login

## AI Usage

- I figured out that `user_id` should not be added to `jewellery_items` because jewellery items are public, not personal data. I also wanted to show prices based on the user's region, but the API does not provide location info, so I asked ai for alternatives. Ai suggested a preferred currency selector that users set manually, so moving the currency selector from the detail screen to the user profile, The idea of separating admin and regular user roles was my own — admin manages the catalogue, users manage their favourites.

## Test Accounts

| Role  | Email                       | Password |
| ----- | --------------------------- | -------- |
| Admin | admin@gmail.com             | test123  |
| User  | (register your own account) |
