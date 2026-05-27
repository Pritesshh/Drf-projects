from django.db import models


class Category(models.Model):
    name = models.CharField(max_length=100)
    shop = models.ForeignKey("users.Shop", on_delete=models.CASCADE, related_name="categories")
    order = models.IntegerField(default=0)

    class Meta:
        db_table = "categories"
        unique_together = ("name", "shop")
        ordering = ["order"]

    def __str__(self):
        return self.name


class Product(models.Model):
    GST_SLABS = [(0, "0%"), (5, "5%"), (12, "12%"), (18, "18%"), (28, "28%")]

    name = models.CharField(max_length=255)
    sku = models.CharField(max_length=100)
    shop = models.ForeignKey("users.Shop", on_delete=models.CASCADE, related_name="products")
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, related_name="products")
    price = models.DecimalField(max_digits=10, decimal_places=2)
    gst_slab = models.IntegerField(choices=GST_SLABS, default=0)
    stock = models.IntegerField(default=0)
    low_stock_threshold = models.IntegerField(default=10)
    unit = models.CharField(max_length=20, default="pcs")
    hsn_code = models.CharField(max_length=10, blank=True)
    batch_number = models.CharField(max_length=50, blank=True)
    expiry_date = models.DateField(null=True, blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "products"
        unique_together = ("sku", "shop")

    def __str__(self):
        return f"{self.name} ({self.sku})"

    @property
    def price_with_gst(self):
        return self.price * (1 + self.gst_slab / 100)

    @property
    def gst_amount(self):
        return self.price * (self.gst_slab / 100)

    @property
    def stock_status(self):
        if self.stock == 0:
            return "out_of_stock"
        if self.stock <= self.low_stock_threshold:
            return "low"
        return "sufficient"
