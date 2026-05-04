# Day and Night Restaurant Website

A modern, responsive website for **Day and Night**, a fast-food restaurant located in Gambat City, Sindh, Pakistan.

## Features

- 🏠 **Home Page** - Hero section, featured dishes, testimonials, and CTAs
- 📖 **About Page** - Restaurant history, mission, vision, and team
- 🍔 **Menu Page** - Full menu with category filtering
- 🛒 **Online Ordering** - Interactive cart system with checkout
- 📞 **Contact Page** - Contact form, location, and opening hours
- 🖼️ **Gallery** - Image gallery with lightbox
- 📝 **Blog** - News, recipes, and promotions
- 📱 **Fully Responsive** - Works on all devices
- 🎨 **Modern UI** - Tailwind CSS with custom animations

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** React Icons
- **State Management:** React Context API

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd day-and-night-website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Project Structure

```
day-and-night-website/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Home page
│   │   ├── about/        # About page
│   │   ├── menu/         # Menu page
│   │   ├── order/        # Order/Checkout page
│   │   ├── contact/      # Contact page
│   │   ├── gallery/      # Gallery page
│   │   └── blog/         # Blog page
│   ├── components/       # Reusable React components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── DishCard.tsx
│   │   ├── ReviewCard.tsx
│   │   ├── CategoryFilter.tsx
│   │   └── OrderForm.tsx
│   ├── context/          # React Context providers
│   │   └── CartContext.tsx
│   ├── data/             # Static data files
│   │   └── menuData.ts
│   └── lib/              # Utility functions
├── public/               # Static assets
│   └── images/           # Image files
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs
```

## Pages Overview

### Home Page (`/`)
- Hero section with CTA buttons
- Features section
- Featured dishes showcase
- About preview
- Customer testimonials
- CTA section

### About Page (`/about`)
- Restaurant story
- Mission and vision
- Core values
- Team introduction
- Statistics

### Menu Page (`/menu`)
- Full menu with all items
- Category filtering
- Add to cart functionality
- Item details (price, description, dietary info)

### Order Page (`/order`)
- Shopping cart
- Quantity management
- Checkout form
- Delivery/Pickup options
- Payment method selection
- Order confirmation

### Contact Page (`/contact`)
- Contact form with validation
- Contact information
- Opening hours
- Social media links
- Location map placeholder

### Gallery Page (`/gallery`)
- Image grid with categories
- Lightbox modal
- Category filtering

### Blog Page (`/blog`)
- Blog post listings
- Category filtering
- Newsletter subscription
- Pagination placeholder

## Customization

### Adding Menu Items

Edit `src/data/menuData.ts` to add or modify menu items:

```typescript
{
  id: 1,
  name: "Your Item Name",
  description: "Item description",
  price: 999,
  category: "Burgers",
  image: "/images/your-image.jpg",
  isPopular: true,
  isVegetarian: false,
}
```

### Changing Colors

Edit `tailwind.config.ts` to customize the color scheme:

```typescript
colors: {
  primary: { /* ... */ },
  secondary: { /* ... */ },
  accent: { /* ... */ },
}
```

### Adding Images

Place your images in the `public/images/` directory and update the paths in the components.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository to Vercel
3. Deploy automatically

### Other Platforms

```bash
npm run build
npm run start
```

## To-Do / Future Enhancements

- [ ] Add real images for dishes and restaurant
- [ ] Integrate Google Maps API
- [ ] Add backend for order management
- [ ] Implement user authentication
- [ ] Add order tracking
- [ ] Integrate payment gateway
- [ ] Add admin dashboard
- [ ] Implement social media feed integration
- [ ] Add push notifications
- [ ] Multi-language support (Urdu/English)

## License

This project is created for Day and Night Restaurant, Gambat.

## Contact

For questions or support, please contact the development team.
