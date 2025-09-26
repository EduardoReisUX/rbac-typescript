# Implementation of Role-Based Access Control using TypeScript

- Inviting new users to join your platform
  POST /v1/user/invite

- Publish site using custom domain
  POST /v1/site/publish

- View product catalog
  GET /v1/products

- Create new product
  POST /v1/product

- View sales transaction details by transaction ID
  GET /v1/sales/:id

- Update product information by ID
  PUT /v1/product/:id

| Endpoint              | Free | Standard | Enterprise |
| :-------------------- | :--- | :------- | :--------- |
| POST /v1/site/publish | ❌   | ❌       | ✅         |
| POST /v1/user/invite  | ❌   | ✅       | ✅         |
| POST /v1/product      | ❌   | ✅       | ✅         |
| PUT /v1/product/:id   | ❌   | ✅       | ✅         |
| GET /v1/products      | ✅   | ✅       | ✅         |
| GET /v1/sales/:id     | ✅   | ✅       | ✅         |
