class Order:
    def __init__(self, id, user_id, items, total, status='pendiente'):
        self.id = id
        self.user_id = user_id
        self.items = items
        self.total = total
        self.status = status
