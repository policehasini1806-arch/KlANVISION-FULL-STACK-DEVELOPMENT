# E-Commerce Order & Inventory Management System

React (Vite) + Spring Boot 3 (Java 17) + MySQL.

## Run
1. Set your MySQL password in `backend/src/main/resources/application.properties` (database `ecommerce_db` is created automatically).
2. Backend: `cd backend && mvn spring-boot:run` → http://localhost:8080
3. Frontend: `cd frontend && npm install && npm run dev` → http://localhost:5173

On first start the backend seeds an admin (**admin@shop.com / admin123**) and 6 demo products.

## Roles
| Role | Can do |
|------|--------|
| Admin | Add/edit/delete products, view customers, view all orders, move orders Placed → Processing → Shipped → Delivered, cancel orders |
| Customer | Register, browse/search products, view details, manage cart (add / change quantity / remove), checkout, view orders, cancel Placed/Processing orders |
| Visitor | Browse and search products |

## Inventory & transaction rules
- **Place order** (`OrderService.place`) is one `@Transactional` method: for every cart item it runs an atomic
  `UPDATE products SET quantity = quantity - :qty WHERE id = :id AND quantity >= :qty`. If any item returns 0 rows
  (not enough stock) an exception rolls back everything: no stock changes, no order saved, cart untouched.
  Because the check is inside the UPDATE itself, two customers buying the last item at the same time cannot oversell it.
- **Cancel order** (`OrderService.cancel`) locks the order row (`PESSIMISTIC_WRITE`), rejects orders that are already
  CANCELLED, only allows PLACED/PROCESSING, and stores a `stockRestored` flag, so stock is added back **exactly once**.
- Cart: quantity must be ≥ 1 and cannot exceed available stock; out-of-stock products can't be added.
- Order items store a snapshot of product name and unit price, so later product edits don't change old orders.
- Products that appear in past orders can't be deleted (set quantity to 0 instead).
- Search: `GET /api/products?q=&category=` — `q` matches name, category or product ID.

## API summary
- Auth: `POST /api/auth/login`, `POST /api/auth/register`
- Customers: `GET /api/customers`, `GET/PUT /api/customers/{id}`
- Products: `GET /api/products`, `GET /api/products/categories`, `GET/PUT/DELETE /api/products/{id}`, `POST /api/products`
- Cart: `GET /api/cart/{customerId}`, `POST /api/cart/{customerId}/items`, `PUT|DELETE /api/cart/{customerId}/items/{productId}`
- Orders: `POST /api/orders`, `GET /api/orders`, `GET /api/orders/customer/{id}`, `GET /api/orders/{id}`, `PUT /api/orders/{id}/cancel`, `PUT /api/orders/{id}/status?status=`

## Production notes
Role checks are enforced in the UI routes only; add Spring Security + JWT so the API enforces roles and ownership (e.g. a customer can only touch their own cart and orders). Payments are not included.
