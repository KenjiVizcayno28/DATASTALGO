from django.core.management.base import BaseCommand
from base.models import Product
from base.products import products

class Command(BaseCommand):
    help = 'Load sample products from products.py into the database'

    def handle(self, *args, **options):
        # Clear existing products
        Product.objects.all().delete()
        
        # Load products from products.py
        for product in products:
            Product.objects.create(
                _id=int(product['_id']),
                name=product['name'],
                image=product['image'],
                description=product['description'],
                brand=product['brand'],
                category=product['category'],
                price=product['price'],
                countInStock=product['countInStock'],
                rating=product['rating'],
                numReviews=product['numReviews']
            )
        
        self.stdout.write(self.style.SUCCESS(f'Successfully loaded {len(products)} products'))
