from marshmallow import Schema, fields

class ProductSchema(Schema):
    id = fields.Int()
    name = fields.Str(required=True)
    price = fields.Float(required=True)
    category_id = fields.Int(required=True)
    description = fields.Str(load_default=None)