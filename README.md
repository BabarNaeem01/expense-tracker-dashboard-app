# Expense Tracker Dashboard App

## Overview

This project is a mobile expense tracker dashboard that reads transaction data from MySQL, summarizes financial totals with `reduce`, and displays recent entries in a compact mobile layout.

The design intentionally emphasizes core product thinking: transforming raw transaction data into meaningful user-facing metrics such as income, expenses, and available balance.

## Architecture

```mermaid
flowchart LR
    A["Dashboard UI"] --> B["Express API on port 4104"]
    B --> C["mysql2 pool"]
    C --> D["MySQL database: assignment3_app4"]
```

## Key Features

- Fetches transactions from a dedicated MySQL schema
- Calculates income, expenses, and balance in the frontend
- Displays a financial summary card and transaction list
- Keeps the backend focused on clean transaction retrieval
- Uses isolated data and port configuration per app

## Technology Stack

- React Native with Expo SDK 54
- Express.js
- mysql2
- MySQL via XAMPP

## API Contract

### `GET /transactions`

Returns an array of transaction records:

```json
[
  {
    "id": 1,
    "type": "income",
    "amount": "2500.00",
    "category": "Salary",
    "date": "2026-04-01"
  }
]
```

## Database Design

Database: `assignment3_app4`

Table: `transactions`

| Column | Type |
|---|---|
| id | INT, PK, AUTO_INCREMENT |
| type | ENUM('income','expense') |
| amount | DECIMAL(10,2) |
| category | VARCHAR(80) |
| date | DATE |

## Calculation Pipeline

```mermaid
flowchart TD
    A["Fetch transactions"] --> B["Map records into UI state"]
    B --> C["Reduce over amounts"]
    C --> D["Income total"]
    C --> E["Expense total"]
    C --> F["Balance"]
```

## Project Structure

```text
.
├── App.js
├── AppMain.js
├── server.js
├── sql2.sql
├── package.json
└── .gitignore
```

## Run Locally

1. Start MySQL in XAMPP.
2. Import [`sql2.sql`](./sql2.sql).
3. Run `npm install`
4. Run `node server.js`
5. Run `npx expo start -c`

Backend port: `4104`

## Engineering Notes

- The summary layer is derived from server data rather than stored separately, which keeps the design normalized.
- This project showcases the ability to turn raw backend data into concise decision-making UI.
