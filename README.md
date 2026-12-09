# IFG Inventory Management

A simple inventory management app built for the IFG Frontend Developer take-home test.

**Live Demo:** https://ifg-test-black.vercel.app/products  
**GitHub:** https://github.com/dudiali/ifg-test

## Features

- View, search, filter, and sort products.
- Pagination with responsive table and grid views.
- Add new products with form validation.
- Update product stock and delete products.
- Keep filters and pagination in sync with the URL.
- Optimistic updates with error handling and retry.

## Tech Stack

- Next.js and TypeScript
- Tailwind CSS
- Redux Toolkit and RTK Query
- React Hook Form and Yup
- Vitest, React Testing Library, and MSW

## Getting Started

Clone the repository and install dependencies:

```bash
git clone https://github.com/dudiali/ifg-test.git
cd ifg-test
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000.

## Available Scripts

| Command                 | Description              |
| ----------------------- | ------------------------ |
| `npm run dev`           | Start development server |
| `npm run build`         | Build for production     |
| `npm run lint`          | Run ESLint               |
| `npm run type-check`    | Check TypeScript         |
| `npm run test`          | Run tests                |
| `npm run test:coverage` | Run tests with coverage  |

## Testing

Run the test coverage report:

```bash
npm run test:coverage
```

Latest result before the Add Product implementation: **49 tests passed**, with over 90% coverage across all metrics. Re-run coverage to get the latest result.

## Technical Notes

- **State management:** Redux Toolkit manages inventory filters and UI state, while RTK Query handles API requests and caching.
- **Search:** A 300ms debounce helps avoid unnecessary requests while typing.
- **URL sync:** Search, category, sorting, and pagination are reflected in the URL.
- **Optimistic updates:** Stock updates and deletion update the UI immediately, with rollback and retry on failure.

## Notes

This project uses [DummyJSON](https://dummyjson.com/) for product data. Its API does not permanently save create, update, or delete operations, so these features are for demonstration purposes.

## Screenshots

### Inventory Dashboard

![Inventory Dashboard](docs/screenshots/inventory.png)

### Search & Filter

![Search and Filter](docs/screenshots/search-filter.png)

### Add Product

![Add Product](docs/screenshots/add-product.png)

### Grid View

![Grid View](docs/screenshots/grid-view.png)
