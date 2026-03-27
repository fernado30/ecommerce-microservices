from marshmallow import Schema, fields

class CartItemSchema(Schema):
    id = fields.Int()
    user_id = fields.Int(required=True)
    product_id = fields.Int(required=True)
    quantity = fields.Int(required=True)