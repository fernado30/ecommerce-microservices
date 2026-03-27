erDiagram
    %% Relaciones Lógicas (Basadas en IDs, no en Foreign Keys físicas entre servicios)
    USERS ||--o{ ORDERS : "identificado por user_id"
    CATEGORIES ||--o{ PRODUCTS : "identificado por category_id"
    USERS ||--o{ CARTS : "identificado por user_id"
    PRODUCTS ||--o{ CARTS : "identificado por product_id"
    ORDERS ||--o{ ORDER_ITEMS : "contiene"
    PRODUCTS ||--o{ ORDER_ITEMS : "referenciado en"

    USERS {
        int id PK
        string username
        string email
        string password
        string role
    }

    CATEGORIES {
        int id PK
        string name
    }

    PRODUCTS {
        int id PK
        string name
        decimal price
        int category_id
        boolean is_on_sale
        int discount_percentage
        text description
    }

    CARTS {
        int id PK
        int user_id
        int product_id
        int quantity
    }

    ORDERS {
        int id PK
        int user_id
        decimal total
        string status
    }

    ORDER_ITEMS {
        int id PK
        int order_id PK
        int product_id
        int quantity
        decimal price
    }