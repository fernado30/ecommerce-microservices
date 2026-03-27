import unittest
from app import app

class TestCategories(unittest.TestCase):
    def setUp(self):
        self.app = app.test_client()

    def test_get_categories(self):
        response = self.app.get('/categories')
        self.assertEqual(response.status_code, 200)

if __name__ == '__main__':
    unittest.main()