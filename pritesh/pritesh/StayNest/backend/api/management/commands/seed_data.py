from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from api.models import Hostel, Room, Amenity, Review


class Command(BaseCommand):
    help = 'Seeds the database with sample data'

    def handle(self, *args, **options):
        self.stdout.write('Seeding data...')

        if not User.objects.filter(username='admin').exists():
            User.objects.create_superuser('admin', 'admin@staynest.com', 'admin123')
            self.stdout.write('  Created admin user')

        amenities_data = [
            ('WiFi', 'wifi'), ('AC', 'snowflake'), ('Geyser', 'droplets'),
            ('Washing Machine', 'washing-machine'), ('Power Backup', 'zap'),
            ('Security Guard', 'shield'), ('CCTV', 'camera'), ('Kitchen', 'utensils'),
            ('Common Room', 'tv'), ('Gym', 'dumbbell'), ('Parking', 'car'),
            ('Laundry', 'wind'), ('Housekeeping', 'broom'), ('Mess', 'utensils-crossed'),
            ('Study Room', 'book-open'), ('Rooftop', 'sun'), ('Garden', 'flower'),
            ('Water Purifier', 'droplet'), ('Lift', 'arrow-up-down'), ('Medical Kit', 'heart'),
        ]
        amenity_objs = []
        for name, icon in amenities_data:
            obj, _ = Amenity.objects.get_or_create(name=name, defaults={'icon': icon})
            amenity_objs.append(obj)
        self.stdout.write(f'  Created {len(amenity_objs)} amenities')

        hostels_data = [
            {
                'name': 'Zolo Haus Baker Street',
                'slug': 'zolo-haus-baker-street',
                'description': 'Premium co-living space designed for working professionals and students. Experience luxurious living with top-notch amenities, fully furnished rooms, and a vibrant community atmosphere. Located in the heart of the city with excellent connectivity.',
                'short_description': 'Premium co-living with modern amenities in prime location',
                'location': 'Baker Street, Indiranagar',
                'city': 'Bangalore',
                'state': 'Karnataka',
                'gender': 'co-living',
                'starting_price': 12000,
                'is_featured': True,
                'images': [
                    'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800',
                    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
                    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
                ],
            },
            {
                'name': 'Stanza Living Sector 14',
                'slug': 'stanza-living-sector-14',
                'description': 'Student-centric hostel with a focus on comfort, safety, and academic excellence. Fully furnished rooms with ergonomic study desks, high-speed WiFi, and nutritious meals included. 24/7 security and CCTV surveillance.',
                'short_description': 'Student-friendly accommodation near top colleges',
                'location': 'Sector 14, HSR Layout',
                'city': 'Bangalore',
                'state': 'Karnataka',
                'gender': 'boys',
                'starting_price': 8500,
                'is_featured': True,
                'images': [
                    'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
                    'https://images.unsplash.com/photo-1564078516393-cf04bd96a897?w=800',
                    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
                ],
            },
            {
                'name': 'NestAway Koramangala',
                'slug': 'nestaway-koramangala',
                'description': 'Beautifully designed shared homes in Bangalore\'s most sought-after neighborhood. Each room comes with premium furniture, blackout curtains, and ample storage. Common areas include a fully equipped kitchen and a cozy living room.',
                'short_description': 'Designer shared homes in Koramangala',
                'location': '5th Block, Koramangala',
                'city': 'Bangalore',
                'state': 'Karnataka',
                'gender': 'co-living',
                'starting_price': 15000,
                'is_featured': True,
                'images': [
                    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
                    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
                    'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800',
                ],
            },
            {
                'name': 'Oxford Mens Hostel',
                'slug': 'oxford-mens-hostel',
                'description': 'Affordable and comfortable accommodation for men. Clean rooms, hygienic food, and a disciplined environment. Close to major IT parks and educational institutions. Transport facility available.',
                'short_description': 'Affordable mens hostel near IT parks',
                'location': 'Thoraipakkam, OMR',
                'city': 'Chennai',
                'state': 'Tamil Nadu',
                'gender': 'boys',
                'starting_price': 6000,
                'is_featured': False,
                'images': [
                    'https://images.unsplash.com/photo-1598928506311-c55ez3f0e9e8?w=800',
                    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
                ],
            },
            {
                'name': 'Lavanya Ladies PG',
                'slug': 'lavanya-ladies-pg',
                'description': 'A safe and secure PG accommodation exclusively for women. Features spacious rooms with attached bathrooms, purified water, nutritious meals, and a peaceful atmosphere. Walking distance to metro station.',
                'short_description': 'Safe and secure PG for women near metro',
                'location': 'Adyar, Gandhi Nagar',
                'city': 'Chennai',
                'state': 'Tamil Nadu',
                'gender': 'girls',
                'starting_price': 7500,
                'is_featured': True,
                'images': [
                    'https://images.unsplash.com/photo-1564078516393-cf04bd96a897?w=800',
                    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
                ],
            },
            {
                'name': 'CoHo Powai',
                'slug': 'coho-powai',
                'description': 'Luxury co-living spaces with stunning lake views. Every room is designed by top interior designers with imported furniture. Enjoy the rooftop infinity pool, gym, and co-working spaces. A lifestyle, not just a stay.',
                'short_description': 'Luxury co-living with lake views in Powai',
                'location': 'Powai, Hiranandani Gardens',
                'city': 'Mumbai',
                'state': 'Maharashtra',
                'gender': 'co-living',
                'starting_price': 25000,
                'is_featured': True,
                'images': [
                    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
                    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
                    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
                ],
            },
            {
                'name': 'Student Care PG Andheri',
                'slug': 'student-care-pg-andheri',
                'description': 'Budget-friendly PG in Western Suburbs designed for students. Walking distance to multiple coaching centers and colleges. Provides study rooms, library access, and career counseling sessions.',
                'short_description': 'Budget PG near coaching centers in Andheri',
                'location': 'Andheri West, Lokhandwala',
                'city': 'Mumbai',
                'state': 'Maharashtra',
                'gender': 'boys',
                'starting_price': 9000,
                'is_featured': False,
                'images': [
                    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
                    'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
                ],
            },
            {
                'name': 'Elite Living GK II',
                'slug': 'elite-living-gk-ii',
                'description': 'Premium co-living in South Delhi\'s most elite neighborhood. Italian marble flooring, modular kitchens, and designer bathrooms. Features a private terrace garden and a state-of-the-art fitness center.',
                'short_description': 'Elite co-living in Greater Kailash',
                'location': 'Greater Kailash II',
                'city': 'Delhi',
                'state': 'Delhi',
                'gender': 'co-living',
                'starting_price': 22000,
                'is_featured': True,
                'images': [
                    'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800',
                    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
                    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
                ],
            },
            {
                'name': 'Hive Hostel Dwarka',
                'slug': 'hive-hostel-dwarka',
                'description': 'Modern hostel with a buzzing community. Events, movie nights, and networking sessions organized weekly. Co-working spaces, gaming zones, and a rooftop cafe. Perfect for young professionals.',
                'short_description': 'Community-driven hostel with events & co-working',
                'location': 'Sector 12, Dwarka',
                'city': 'Delhi',
                'state': 'Delhi',
                'gender': 'co-living',
                'starting_price': 11000,
                'is_featured': False,
                'images': [
                    'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800',
                    'https://images.unsplash.com/photo-1564078516393-cf04bd96a897?w=800',
                ],
            },
            {
                'name': 'Saffron Stay BTM',
                'slug': 'saffron-stay-btm',
                'description': 'Homely atmosphere with personalized care. Each resident gets a dedicated caretaker. Home-cooked meals, regular housekeeping, and a family-like environment. Ideal for those moving to a new city.',
                'short_description': 'Homely PG with personalized care in BTM',
                'location': 'BTM Layout, 2nd Stage',
                'city': 'Bangalore',
                'state': 'Karnataka',
                'gender': 'girls',
                'starting_price': 10000,
                'is_featured': False,
                'images': [
                    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
                    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
                ],
            },
        ]

        room_types_availability = {
            'single': {'total': 5, 'price_mult': 1.0, 'deposit_mult': 1.0},
            'double': {'total': 10, 'price_mult': 0.6, 'deposit_mult': 0.7},
            'triple': {'total': 15, 'price_mult': 0.45, 'deposit_mult': 0.5},
            'four': {'total': 20, 'price_mult': 0.35, 'deposit_mult': 0.4},
            'six': {'total': 24, 'price_mult': 0.25, 'deposit_mult': 0.3},
            'dorm': {'total': 30, 'price_mult': 0.2, 'deposit_mult': 0.25},
        }

        for h_data in hostels_data:
            hostel, created = Hostel.objects.get_or_create(
                slug=h_data['slug'],
                defaults=h_data
            )
            if created:
                hostel.amenities.set(amenity_objs[:12])
                for rtype, info in room_types_availability.items():
                    price = int(h_data['starting_price'] * info['price_mult'])
                    deposit = int(h_data['starting_price'] * info['deposit_mult'])
                    Room.objects.create(
                        hostel=hostel,
                        room_type=rtype,
                        price_per_month=max(price, 3000),
                        security_deposit=max(deposit, 2000),
                        total_beds=info['total'],
                        available_beds=info['total'],
                        images=h_data['images'],
                    )
                Review.objects.create(
                    hostel=hostel,
                    user=User.objects.filter(is_superuser=True).first() or User.objects.first(),
                    rating=4,
                    comment=f'Great place to stay! Very clean and well-maintained. The amenities are top-notch. Highly recommended for anyone looking for a comfortable stay in {hostel.city}.'
                )
                self.stdout.write(f'  Created: {hostel.name}')

        self.stdout.write(self.style.SUCCESS('Seeding completed!'))
