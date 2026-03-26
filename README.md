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
  isFavourite: boolean;
}
```

---

## UI Sketches

![Wireframe](wireframe.png)

**Row 1 — Home Screen Views:**

- **List View (filtered):** Products displayed as horizontal rows in a FlatList. The "ring" chip is selected, filtering to show only rings. Each row shows a thumbnail, title, price, and favourite toggle.
- **Card View (home):** All products shown in a 2-column grid with image-focused cards. The "All" chip is selected, displaying every item. Each card has a favourite toggle.
- **Product Detail:** Tapping an item pushes the detail screen onto the stack, showing full-size image, title, description, category, price, with Edit, Favourite, and Delete actions.
- **Delete Confirmation:** Delete is triggered via Alert.alert() from the detail screen.

**Row 2 — CRUD & Favourites:**

- **Create Product:** Presented as a modal with inputs for title, category (dropdown), price, and description.
- **Edit Product:** Pushed onto the stack with pre-filled inputs for title, category, price, and description.
- **Favourites Tab:** Displays only items where isFavourite is true, with the same card/list layout. Tapping an item navigates to Product Detail.

**Shared across all views:** Header (Yue logo + title), Sort dropdown, View toggle, Category chips (All / Ring / Earring / Bracelet / Necklace), and Tab bar (Home / Favourites).

---

## Route Plan

### Main Routes (Tabs)

| Route                | Screen                                               |
| -------------------- | ---------------------------------------------------- |
| `/`                  | Root (redirects to /home)                            |
| `/(tabs)/home`       | Product catalogue with filter, sort, and view toggle |
| `/(tabs)/favourites` | Favourite items list                                 |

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

### Not Actual Routes

- **Delete:** Triggered via `Alert.alert()` from detail screen
- **Filter/Sort/View Toggle:** UI state within /home, not separate routes
- **Favourite toggle:** Action on item card, not a route

---

## State Diagram

```mermaid
stateDiagram-v2
    [*] --> Home

    Home --> ProductDetail : tap item
    Home --> CreateProduct : tap + button
    Home --> Favourites : tab button

    ProductDetail --> Home : back
    ProductDetail --> EditProduct : tap edit
    ProductDetail --> DeleteAlert : tap delete

    EditProduct --> ProductDetail : save / cancel

    CreateProduct --> Home : save / cancel

    DeleteAlert --> Home : confirm
    DeleteAlert --> ProductDetail : cancel

    Favourites --> Home : tab button
    Favourites --> FavProductDetail : tap item

    FavProductDetail --> Favourites : back
    FavProductDetail --> EditProduct : tap edit
    FavProductDetail --> DeleteAlert : tap delete
```

---

## Component List

| Component       | Description                                                                             |
| --------------- | --------------------------------------------------------------------------------------- |
| `Header`        | Yue logo and app title                                                                  |
| `SortButtons`   | Dropdown for sort options (Default / Price ↑ / Price ↓)                                 |
| `ViewToggle`    | Button to switch between list view and card view                                        |
| `FilterButtons` | Horizontal chips to filter by category (All / Ring / Earring / Bracelet / Necklace)     |
| `ItemCard`      | Single product card for card view — shows photo, title, price, favourite toggle         |
| `ItemList`      | Single product row for list view — shows thumbnail, title, price, favourite toggle      |
| `CardView`      | FlatList container with 2-column grid rendering ItemCard components                     |
| `ListView`      | FlatList container with single column rendering ItemList components                     |
| `ProductDetail` | Full detail screen with image, title, description, category, price, edit/delete buttons |
| `CreateProduct` | Modal form to add a new item (title, category, price, description)                      |
| `EditProduct`   | Form screen to edit an existing item, pre-filled with current values                    |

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

The app uses two tables:

- **`jewellery_items`**: Persists all jewellery CRUD data locally, replacing the previous in-memory state.
- **`exchange_rate_cache`**: Caches API exchange rate data to avoid repeated network calls. Each row represents one currency pair (e.g. CAD → CNY). Cache expires after 24 hours.

\```sql
CREATE TABLE IF NOT EXISTS jewellery_items (
id INTEGER PRIMARY KEY AUTOINCREMENT,
name TEXT NOT NULL,
category TEXT NOT NULL,
description TEXT,
price REAL NOT NULL,
material TEXT,
image_uri TEXT,
is_favourite INTEGER DEFAULT 0,
created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS exchange_rate_cache (
id INTEGER PRIMARY KEY,
from_currency TEXT NOT NULL, -- base currency, e.g 'CAD'
to_currency TEXT NOT NULL, -- target currency, e.g 'CNY', 'USD', 'EUR'
rate REAL NOT NULL,
cached_at INTEGER NOT NULL -- Unix timestamp, expires after 24 hours
);
\```

### API Integration Plan

|                       | Details                                                                                                        |
| --------------------- | -------------------------------------------------------------------------------------------------------------- |
| **API endpoint**      | `https://api.exchangerate-api.com/v4/latest/CAD`                                                               |
| **Data fetched**      | Exchange rates from CAD to CNY, USD, and EUR                                                                   |
| **Cache strategy**    | Cache for 24 hours, re-fetch if `cached_at` is older than 24 hours                                             |
| **Update logic**      | On opening the Rates tab, check `cached_at` in SQLite. If stale or empty, fetch from API and update all 3 rows |
| **Offline behavior**  | If fetch fails, display last cached rates with a "Last updated: X hours ago" message                           |
| **User-created data** | Full CRUD on `jewellery_items` (create, edit, delete, favourite)                                               |
