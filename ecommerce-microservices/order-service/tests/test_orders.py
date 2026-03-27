import unittest
from app import app

class TestOrders(unittest.TestCase):
    def setUp(self):
        self.app = app.test_client()

    def test_get_orders(self):
        response = self.app.get('/orders?user_id=1')
        self.assertEqual(response.status_code, 200)

if __name__ == '__main__':
    unittest.main()