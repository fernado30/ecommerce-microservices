from marshmallow import Schema, fields

class OrderSchema(Schema):
    id       = fields.Int()
    user_id  = fields.Int(required=True)
    items    = fields.List(fields.Dict(), required=True)
    total    = fields.Float(required=True)
    status   = fields.Str()
