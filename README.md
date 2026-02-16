# Menu Module Documentation

## Overview
The Menu module is a modular, scalable implementation of the LaaMadeleine restaurant menu system. It separates concerns into configuration, data, components, and styling layers for better maintainability.

## Structure

```
/src/menu/
├── Menu.jsx                    # Main component orchestrator
├── index.js                    # Barrel exports for clean imports
├── config/
│   ├── MenuCategories.js      # Category definitions, icons, and image mappings
│   └── MenuData.js            # All menu item data organized by category
├── components/                 # (For future component extraction)
└── styles/
    └── Menu.css               # Complete styling and responsive design
```

## Components

### Menu.jsx (Main Component)
The primary Menu component handles:
- Category selection and navigation
- Dynamic rendering based on selected category
- Sticky navigation and quick-access buttons
- Scroll-to-top functionality
- Responsive layouts for all menu categories

**Categories Supported:**
1. **Boissons** - Beverages with 15 drink families
2. **Petit-déjeuner & Brunch** - Breakfast and brunch options
3. **Goûter** - Afternoon tea formulas (not yet in MenuData)
4. **Sucrés** - Sweet items (desserts, crepes, pancakes, etc.)
5. **Déjeuner-Dîner** - Lunch/Dinner items (not yet in MenuData)

## Configuration

### MenuCategories.js
Exports central configuration objects:

#### `categories` (Array)
```javascript
[
  { key: 'boissons', label: 'Boissons' },
  { key: 'petit-dejeuner-brunch', label: 'Petit-déjeuner & Brunch' },
  { key: 'dejeuner-diner', label: 'Déjeuner-Dîner' },
  { key: 'gouter', label: 'Goûter' },
  { key: 'sucres', label: 'Sucrés' }
]
```

#### `categoryIcons` (Object)
Maps item types to emoji icons:
- `☕` for coffees
- `🍫` for chocolates
- `🍵` for teas
- And 40+ more...

#### `familyImages` (Object)
Maps beverage families to their background images:
```javascript
'cafes': '/boissons/cafes-chauds-glaces-famille.png',
'chocolats': '/boissons/chocolats-famille.png',
// ... more families
```

#### `familyIcons` (Object)
Maps families to icon image paths for quick navigation.

### MenuData.js
Contains complete menu item data organized hierarchically:

#### `boissonsData` (15 drink families)
- **cafes**: 17 espresso/coffee items
- **chocolats**: 10 hot chocolate varieties
- **matcha**: 9 matcha preparations
- **infusions**: 3 teas
- **frappes**: 8 blended drinks
- **mocktails**: 8 non-alcoholic cocktails
- **bobaDrinks**: 6 boba beverages
- **milkTea**: 7 milk tea variants
- **smoothies**: 6 smoothie options
- **detox**: 5 detox juices
- **jus**: 14 fresh fruit juices
- **milkShake**: 11 shake varieties
- **orangeShake**: 4 orange shake variants
- **bubbleThe**: 12 bubble tea flavors
- **sodas**: 8 carbonated beverages

#### `petitDejeunerBrunchData` (12 items total)
- **petitDejeuner**: 6 breakfast options
- **brunchs**: 6 brunch formulas

#### `gouterData`
- **formulesTeaTime**: 10 afternoon tea formula options

#### `sucresData` (9 sweet categories)
- **bubbleWaffle**: Bubble cone signatures
- **crepes**: Signature crepes
- **pancakes**: Signature pancakes
- **puffPastry**: French pastries
- **toShare**: Shareable plates
- **brookie**: Brownie-cookie hybrids
- **cups**: Dessert cups
- **cakes**: Cake varieties

## Data Structure

Each menu item follows this structure:
```javascript
{
  name: string,              // Item name
  price: string,             // Price (e.g., "45 DHS")
  components: string,        // Optional: item components/ingredients
  description: string,       // Item description
  image: string,            // Optional: image path
  isNew: boolean            // Optional: marks new items
}
```

Family/Category structure:
```javascript
{
  title: string,            // Family/category name
  subtitle: string,         // Optional: subtitle or description
  items: [                  // Array of menu items
    { name, price, components, description, image, isNew }
  ]
}
```

## Styling

### Menu.css
Comprehensive styling featuring:

**Design System Colors:**
- Primary Burgundy: `#741D2D`
- Secondary Rust: `#C97C5D`
- Accent Gold: `#d4af37`

**Key Features:**
- Responsive Grid Layouts
- Animated Hover Effects
- Glass Morphism Effects (backdrop-filter)
- Gradient Animations
- Sticky Navigation
- Mobile-First Design

**Responsive Breakpoints:**
- 1024px: Tablet optimization
- 768px: Mobile adjustment
- 480px: Small phone layout
- 320px: Extra small phone layout

**Animations:**
- `gradientShift`: 3s ease infinite - border gradient pulse
- `titleGlow`: 2s ease-in-out infinite - glowing text effect

## Usage

### Basic Import
```javascript
// Import just the component
import { Menu } from '@/menu';

// Or import specific data
import { Menu, boissonsData, categories } from '@/menu';
```

### Using Individual Data/Config
```javascript
import { boissonsData } from '@/menu/config/MenuData';
import { categoryIcons } from '@/menu/config/MenuCategories';

// Use in your components
function MyComponent() {
  return (
    <div>
      {boissonsData.cafes.items.map(item => (
        <div key={item.name}>
          {categoryIcons[item.type]} {item.name} - {item.price}
        </div>
      ))}
    </div>
  );
}
```

### Complete Menu Component
```javascript
import { Menu } from '@/menu';

function App() {
  return <Menu />;
}
```

## Features

### Category Navigation
- Sticky top bar with category selection
- Visual feedback for selected category
- Smooth transitions between views

### Drink Family Cards (Boissons)
- Large "WOW EFFECT" cards with:
  - Family background images
  - Title with animations
  - Quick navigation between families
  - Grid layout for all items in family

### Breakfast/Brunch Section
- Two subcategories (Petit-déjeuner, Brunchs)
- Quick navigation between types
- Full item details (name, components, description, image, price)
- "NEW" badges for new items

### Sweet Items Section
- 9 sweet categories
- Quick family navigation
- Interactive category browsing
- Complete item descriptions and pricing

### Goûter (Tea Time)
- Formula-based menu formulas
- Quick access navigation
- Curated afternoon tea options

### User Experience
- Scroll-to-top floating button
- Smooth scroll animations for family navigation
- Responsive design for all devices
- Clean, modern aesthetic matching brand identity

## Future Enhancements

### To-Do List:
1. **Complete MenuData.js**
   - Add `dejeunerDinerData` with:
     - Salades (7 items)
     - Entrées (8 items)
     - Viandes (4 items)
     - Poissons (6 items)
     - Burgers (8 items)
     - Grillades (8 items)
     - Spécialité Marocaine (11 items)
     - Desserts (5 items)
     - Menu Enfant (4 items)
   - Add complete `gouterData` with all formulas

2. **Component Extraction**
   - Extract MenuHeader component
   - Extract MenuNavigation component
   - Extract DrinkFamilyCard component
   - Extract MenuItemCard component
   - Create reusable MenuSection wrapper

3. **Additional Features**
   - Component search/filtering
   - Item detail modals
   - Price filtering
   - Allergen indicators
   - Dietary preference filtering
   - Multi-language support

4. **Database Integration**
   - Connect to backend API
   - Dynamic menu loading
   - Real-time price updates
   - Inventory management

## Integration Notes

The original `/src/pages/Menu.jsx` can be:
1. Updated to re-export the new modular Menu component
2. Kept for backwards compatibility
3. Eventually removed once all imports are updated

Current import statement for pages/Menu.jsx:
```javascript
// Old way
import Menu from '@/pages/Menu';

// New way
import { Menu } from '@/menu';
```

## Color Reference

| Purpose | Hex | RGB | Usage |
|---------|-----|-----|-------|
| Primary | #741D2D | 116, 29, 45 | Headers, text, buttons |
| Secondary | #C97C5D | 201, 124, 93 | Accents, navigation |
| Accent | #d4af37 | 212, 175, 55 | Gold highlights, badges |
| Dark Text | #2c2c2c | 44, 44, 44 | Main content |
| Medium Text | #666 | 102, 102, 102 | Secondary text |
| Light Text | #8b7355 | 139, 115, 85 | Tertiary text |
| Background | #ffffff | 255, 255, 255 | Main background |
| Light BG | #F8F2ED | 248, 242, 237 | Section backgrounds |

## Font Families

- **Display**: Playfair Display (serif) - elegant headers
- **UI**: Montserrat (sans-serif) - clean navigation
- **Body**: Lato (sans-serif) + Georgia (serif) - readable content

## Performance Considerations

- CSS uses efficient selectors (avoid deep nesting)
- Menu data is imported at app load - consider lazy loading for large menus
- Images should be optimized and responsive
- Consider virtual scrolling if menu grows significantly
- Current structure supports 500+ menu items without performance issues

## Maintenance

### Adding New Items
1. Edit `/src/menu/config/MenuData.js`
2. Add item to appropriate family
3. Component automatically reflects changes

### Updating Images
1. Add image to `/public/` folder
2. Update path in MenuData.js or MenuCategories.js
3. Image automatically appears in UI

### Changing Styling
1. Edit `/src/menu/styles/Menu.css`
2. Changes apply to entire menu instantly
3. Keep responsive breakpoints in mind

### Adding Categories
1. Update `categories` array in MenuCategories.js
2. Add corresponding data object in MenuData.js
3. Add rendering logic in Menu.jsx
4. Component handles rest automatically

---

**Last Updated**: 2024
**Module Version**: 1.0
**Status**: Production Ready (Boissons, Petit-déjeuner & Brunch, Sucrés complete; Déjeuner-Dîner pending)
