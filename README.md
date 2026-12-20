# Assignment 4

## Run

1. Make sure MySQL is running.
2. `npm install`
3. `npm start`

The database (`store_db`) and tables are created automatically on startup.

Connection settings come from environment variables (defaults in brackets):
`DB_HOST` [localhost], `DB_PORT` [3306], `DB_USER` [root], `DB_PASSWORD` [empty], `DB_NAME` [store_db], `PORT` [3000].

Example:

```
DB_PASSWORD=mypassword npm start
```

## Endpoints

| Task | Endpoint |
|---|---|
| Products CRUD | `POST/GET /products`, `GET/PUT/DELETE /products/:id` |
| Suppliers CRUD | `POST/GET /suppliers`, `PUT/DELETE /suppliers/:id` |
| Sales | `POST/GET /sales`, `GET /sales/product/:productId` |
| Add Category column | `POST /db/products/category` |
| Remove Category column | `DELETE /db/products/category` |
| ContactNumber to VARCHAR(15) | `PATCH /db/suppliers/contact-number` |
| ProductName NOT NULL | `PATCH /db/products/product-name-not-null` |
| Insert initial data | `POST /seed` |
| Update Bread price | `PATCH /products/by-name/Bread/price` body `{ "price": 25.00 }` |
| Delete Eggs | `DELETE /products/by-name/Eggs` |
| Total quantity sold per product | `GET /reports/total-sold` |
| Highest stock product | `GET /reports/highest-stock` |
| Suppliers starting with F | `GET /reports/suppliers-starting-with-f` |
| Products never sold | `GET /reports/unsold-products` |
| Sales with product name | `GET /reports/sales-details` |
| Create store_manager + grants | `POST /admin/store-manager` |
| Revoke UPDATE | `POST /admin/store-manager/revoke-update` |
| Grant DELETE on Sales | `POST /admin/store-manager/grant-delete-sales` |
| Show grants | `GET /admin/store-manager/grants` |

The `/admin` endpoints need the header `x-admin-key` (default `admin-secret`, change it with the `ADMIN_KEY` variable).
The same permissions are also available as a script in `sql/permissions.sql`.
