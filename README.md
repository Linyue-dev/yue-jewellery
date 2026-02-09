# 💎 Yue Jewellery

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

**Left — Item Detail (Modal):** Tapping a product opens a modal showing the full-size image, title, description, price, and favourite/delete actions.

**Center — List View:** Products displayed as horizontal rows in a FlatList. The "ring" chip is selected, filtering to show only rings. Each row shows a thumbnail, title, description, price, and favourite/delete buttons.

**Right — Grid View:** All products shown in a 2-column grid with image-focused cards. The "All" chip is selected, displaying every item. Each card has favourite and delete buttons.

**Shared across all views:** Header (Yue logo + title), Sort button, Filter by Price button, + Add button, List/Grid view toggle, Category chips (All / Ring / Earring / Bracelet / Necklace), and a Footer placeholder.

---

## Component List

| Component       | Description                                                                                        |
| --------------- | -------------------------------------------------------------------------------------------------- |
| `Header`        | Yue logo and app title                                                                             |
| `FilterBar`     | Row with Sort, Filter by Price, + Add button, and List/Grid view toggle                            |
| `CategoryChips` | Horizontal chips to filter by category (All / Ring / Earring / Bracelet / Necklace)                |
| `ItemCard`      | Single product card for grid view — shows photo, title, price, favourite toggle, and delete button |
| `ItemList`      | FlatList that renders items in either list or grid mode                                            |
| `AddItemForm`   | Modal form with inputs for title, description, price, category. Wrapped in `KeyboardAvoidingView`  |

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
