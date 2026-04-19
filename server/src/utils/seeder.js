import User from '../models/User.js';
import Product from '../models/Product.js';

export const seedData = async () => {
  await User.deleteMany();
  await Product.deleteMany();

  const adminUser = await User.create({
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    isAdmin: true,
  });

  await User.create({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'john1234',
  });

  const products = [
    {
      name: 'Wireless Bluetooth Headphones',
      description: 'Premium noise-cancelling wireless headphones with 30-hour battery life, superior sound quality, and comfortable over-ear design.',
      price: 2999,
      category: 'Electronics',
      stock: 50,
      images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'],
      rating: 4.5,
      numReviews: 12,
    },
    {
      name: 'Mechanical Gaming Keyboard',
      description: 'RGB backlit mechanical keyboard with tactile switches, N-key rollover, and durable aluminum frame for gamers and typists.',
      price: 4500,
      category: 'Electronics',
      stock: 30,
      images: ['https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400'],
      rating: 4.2,
      numReviews: 8,
    },
    {
      name: 'Running Shoes Pro',
      description: 'Lightweight and breathable running shoes with advanced cushioning technology and anti-slip sole for all terrains.',
      price: 3500,
      category: 'Sports',
      stock: 100,
      images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'],
      rating: 4.7,
      numReviews: 25,
    },
    {
      name: 'Smartphone Stand & Desk Organizer',
      description: 'Adjustable aluminum phone stand with built-in cable management and multiple compartments for desk accessories.',
      price: 899,
      category: 'Accessories',
      stock: 200,
      images: ['https://images.unsplash.com/photo-1583394293982-5e4e7d6e0e5a?w=400'],
      rating: 4.0,
      numReviews: 15,
    },
    {
      name: 'Cotton Crew Neck T-Shirt',
      description: 'Premium 100% organic cotton t-shirt with a relaxed fit, available in multiple colors. Soft, breathable, and durable.',
      price: 599,
      category: 'Clothing',
      stock: 150,
      images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400'],
      rating: 4.3,
      numReviews: 40,
    },
    {
      name: 'Smart Watch Series X',
      description: 'Feature-packed smartwatch with heart rate monitoring, GPS, 7-day battery life, and water resistance up to 50 meters.',
      price: 8999,
      category: 'Electronics',
      stock: 25,
      images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'],
      rating: 4.6,
      numReviews: 32,
    },
    {
      name: 'Yoga Mat Premium',
      description: 'Non-slip, eco-friendly yoga mat with alignment lines, 6mm thickness for joint support, and carrying strap.',
      price: 1299,
      category: 'Sports',
      stock: 80,
      images: ['https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400'],
      rating: 4.4,
      numReviews: 18,
    },
    {
      name: 'Stainless Steel Water Bottle',
      description: 'Double-wall vacuum insulated 1L water bottle keeps drinks cold 24hrs or hot 12hrs. BPA-free, leak-proof lid.',
      price: 749,
      category: 'Accessories',
      stock: 120,
      images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400'],
      rating: 4.8,
      numReviews: 55,
    },
    {
      name: 'Leather Wallet Slim',
      description: 'Minimalist genuine leather bifold wallet with RFID blocking, 6 card slots, and a bill compartment.',
      price: 1199,
      category: 'Accessories',
      stock: 60,
      images: ['https://images.unsplash.com/photo-1627123424574-724758594e93?w=400'],
      rating: 4.1,
      numReviews: 22,
    },
    {
      name: 'Casual Denim Jacket',
      description: 'Classic mid-weight denim jacket with button front, chest pockets, and a comfortable relaxed fit for everyday wear.',
      price: 2499,
      category: 'Clothing',
      stock: 45,
      images: ['https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=400'],
      rating: 4.5,
      numReviews: 29,
    },
    {
      name: 'Wireless Charging Pad',
      description: '15W fast wireless charger compatible with all Qi-enabled devices. Slim design with LED indicator and non-slip base.',
      price: 1499,
      category: 'Electronics',
      stock: 70,
      images: ['https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400'],
      rating: 4.2,
      numReviews: 11,
    },
    {
      name: 'Backpack Travel Pro 40L',
      description: '40L waterproof hiking backpack with laptop compartment, multiple organizer pockets, and ergonomic shoulder straps.',
      price: 3999,
      category: 'Sports',
      stock: 35,
      images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400'],
      rating: 4.6,
      numReviews: 17,
    },
  ];

  for (const p of products) {
    await Product.create(p);
  }

  console.log('Data seeded successfully');
  console.log('Admin: admin@example.com / admin123');
  console.log('User:  john@example.com / john1234');
};
