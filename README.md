# IFG Inventory Management

A simple inventory management app built as part of the IFG Frontend Developer take-home test.

## Features

- View, search, filter, and sort products.
- Pagination and responsive table/grid views.
- Update product stock and delete products.
- Add products using a multi-step form.
- Form validation and draft saving.
- Keep filters and pagination in sync with the URL.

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

Open [http://localhost:3000](http://localhost:3000).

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

Latest result: **49 tests passed**, with over 90% coverage across all metrics.

## Notes

This project uses [DummyJSON](https://dummyjson.com/) for product data. Its API does not permanently save create, update, or delete operations, so these features are for demonstration purposes.
