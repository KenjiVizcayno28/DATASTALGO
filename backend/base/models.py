from django.db import models

# Create your models here.
class Product(models.Model):
    _id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=200)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    image = models.ImageField(upload_to='images/', null=True, blank=True)
    brand = models.CharField(max_length=100)
    category = models.CharField(max_length=100)
    countInStock = models.IntegerField()
    rating = models.DecimalField(max_digits=3, decimal_places=2)
    numReviews = models.IntegerField()

    def __str__(self):
        return self.name