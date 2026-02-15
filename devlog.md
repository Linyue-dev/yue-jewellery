# Devlog - Assignment 1

## Approach

I decided to build a jewellery catalogue app called Yue Jewellery because I already have an Etsy store selling handmade Chinese-style jewellery, so I had real product data and photos to work with. I thought it would be more fun to build something I could actually use later.

I started by planning the data model and sketching out wireframes before writing any code. Base on assignment1 requirement to design component, ItemCard, ItemList, CardView, ListView, etc. and built them one at a time, testing each one in App.tsx before moving on to the next.

## Decisions

- **Category chips for filtering**: I used horizontal chip buttons instead of a dropdown because they let users see all options at once and makes it clearer.
- **Dropdown for sort**: Sort options are in a dropdown to save space, since users don't need to see all sort options at the same time.

## Bugs & Roadblocks

- **Filter buttons too tall**: The ScrollView for category chips was stretching to fill available space. Fixed by adding `style={{ flexGrow: 0 }}` to the ScrollView.
- **Cache issues**: After updating components, the Android emulator kept showing old content. Had to run `npx expo start -c` to clear cache.

## Testing

- Tested on both iOS simulator and Android emulator
- Verified filter works in both list and card view
- Verified sort works
- Used `npx expo start -c` to clear cache when testing changes

## AI Tools

I used ai as a tutor throughout the project. such as explain TypeScript and React Native concepts I wasn't familiar with, like union types, flexGrow, and zIndex.

For styling, I used ai to generate initial StyleSheet code (colors, spacing, border radius, shadows, etc.) and then adjusted the values myself to match my wireframe design.
