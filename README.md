# prac13

01CE1412 - Advance Web Technology - Practical-13

Full-stack bundle optimization and environment management demonstration built with Next.js (App Router), React, and JavaScript.

## Features

- Environment variable managed through `.env.local`
- Dynamically imported `StudentInfo` component
- API route that returns student records

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoint

```text
GET http://localhost:3000/api/students
```

Returns:

```json
[
  {
    "id": 1,
    "name": "Manoj",
    "course": "CS"
  },
  {
    "id": 2,
    "name": "Tej",
    "course": "CSE"
  }
]
```

## Scripts

```bash
npm run dev    # start the development server
npm run build  # create a production build
npm run start  # start the production server
```
