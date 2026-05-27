from django.db import models


class Hostel(models.Model):
    GENDER_CHOICES = [
        ('boys', 'Boys Only'),
        ('girls', 'Girls Only'),
        ('co-living', 'Co-Living'),
    ]

    name = models.CharField(max_length=200)
    slug = models.SlugField(max_length=200, unique=True)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    city = models.CharField(max_length=100, db_index=True)
    address = models.TextField()
    facilities = models.JSONField(default=list, blank=True)
    gender_type = models.CharField(max_length=20, choices=GENDER_CHOICES, default='co-living')
    images = models.JSONField(default=list, blank=True)
    owner_contact = models.CharField(max_length=200, blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            from django.utils.text import slugify
            base = slugify(self.name)
            slug = base
            counter = 1
            while Hostel.objects.filter(slug=slug).exists():
                slug = f'{base}-{counter}'
                counter += 1
            self.slug = slug
        super().save(*args, **kwargs)
