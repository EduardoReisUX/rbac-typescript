/* 
https://mingyang-li.medium.com/role-based-access-control-simplified-using-the-power-of-typescript-de09e94353af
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

| Endpoint              | Free | Standard | Enterprise  |
| :-------------------- | :--- | :------- | :-----------|
| POST /v1/site/publish | ❌   | ❌       | ✅         |
| POST /v1/user/invite  | ❌   | ✅       | ✅         |
| POST /v1/product      | ❌   | ✅       | ✅         |
| PUT /v1/product/:id   | ❌   | ✅       | ✅         |
| GET /v1/products      | ✅   | ✅       | ✅         |
| GET /v1/sales/:id     | ✅   | ✅       | ✅         | 
*/

export const actions = [
    "create", "read", "update", "delete", "invite", "publish", "*"
] as const

export type Action = typeof actions[number]

export const resources = [
    "User", "Site", "Product", "Sale", "*"
] as const
export type Resource = typeof resources[number]

export const roles = [
    "free", "standard", "enterprise", "*"
] as const
export type Role = typeof roles[number]

export type StrictPermission = {
    resource: Resource
    actions: Action[]
}

export type RBAC = {
    [key in Role]: StrictPermission[]
}

export const rbac: RBAC = {
    enterprise: [
        {
            resource: '*',
            actions: ['*'],
        },
    ],
    standard: [
        {
            resource: 'User',
            actions: ['*'],
        },
        {
            resource: 'Site',
            actions: ['create', 'read', 'update', 'delete'],
        },
        {
            resource: 'Sale',
            actions: ['*'],
        },
        {
            resource: 'Product',
            actions: ['*'],
        },
    ],
    free: [
        {
            resource: 'User',
            actions: ['read', 'invite'],
        },
        {
            resource: 'Product',
            actions: ['read'],
        },
        {
            resource: 'Site',
            actions: ['read'],
        },
        {
            resource: 'Sale',
            actions: ['read'],
        },
    ],
    '*': [
        {
            resource: "*",
            actions: ["*"]
        }
    ]
};