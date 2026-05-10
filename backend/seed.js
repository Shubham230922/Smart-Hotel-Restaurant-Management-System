const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./src/models/User');
const Dish = require('./src/models/Dish');
const Table = require('./src/models/Table');
const Banner = require('./src/models/Banner');
const Offer = require('./src/models/Offer');

const dishes = [
  { name: 'Paneer Butter Masala', description: 'Rich creamy tomato-based curry with soft paneer cubes', price: 280, category: 'veg', rating: 4.8, ratingCount: 245, orderCount: 1240, todayOrderCount: 124, isBestSeller: true, isTrending: true, isChefRecommended: true, spiceLevel: 'medium', preparationTime: 20, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400' },
  { name: 'Butter Chicken', description: 'Tender chicken in rich buttery tomato gravy', price: 320, category: 'non-veg', rating: 4.9, ratingCount: 312, orderCount: 1560, todayOrderCount: 98, isBestSeller: true, isTrending: true, spiceLevel: 'medium', preparationTime: 25, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400' },
  { name: 'Masala Dosa', description: 'Crispy rice crepe with spiced potato filling', price: 120, category: 'south-indian', rating: 4.7, ratingCount: 189, orderCount: 890, todayOrderCount: 67, isTodaySpecial: true, spiceLevel: 'mild', preparationTime: 15, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400' },
  { name: 'Chicken Biryani', description: 'Aromatic basmati rice with tender chicken and spices', price: 350, category: 'non-veg', rating: 4.9, ratingCount: 428, orderCount: 2100, todayOrderCount: 145, isBestSeller: true, isChefRecommended: true, spiceLevel: 'hot', preparationTime: 35, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400' },
  { name: 'Veg Fried Rice', description: 'Wok-tossed rice with fresh vegetables and soy sauce', price: 180, category: 'chinese', rating: 4.5, ratingCount: 156, orderCount: 678, todayOrderCount: 45, spiceLevel: 'mild', preparationTime: 15, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400' },
  { name: 'Margherita Pizza', description: 'Classic pizza with tomato sauce, mozzarella and basil', price: 299, category: 'fast-food', rating: 4.6, ratingCount: 203, orderCount: 945, todayOrderCount: 56, isTodaySpecial: true, spiceLevel: 'mild', preparationTime: 20, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400' },
  { name: 'Chicken Burger', description: 'Juicy grilled chicken patty with fresh veggies', price: 199, category: 'fast-food', rating: 4.4, ratingCount: 178, orderCount: 756, todayOrderCount: 78, isTrending: true, spiceLevel: 'medium', preparationTime: 12, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
  { name: 'Mango Lassi', description: 'Refreshing yogurt drink with fresh mango pulp', price: 80, category: 'drinks', rating: 4.7, ratingCount: 134, orderCount: 567, todayOrderCount: 89, spiceLevel: 'mild', preparationTime: 5, image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400' },
  { name: 'Gulab Jamun', description: 'Soft milk-solid dumplings soaked in rose syrup', price: 60, category: 'desserts', rating: 4.8, ratingCount: 267, orderCount: 1123, todayOrderCount: 92, isBestSeller: true, spiceLevel: 'mild', preparationTime: 5, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400' },
  { name: 'Idli Sambar', description: 'Steamed rice cakes with lentil soup and chutneys', price: 90, category: 'south-indian', rating: 4.6, ratingCount: 145, orderCount: 534, todayOrderCount: 34, spiceLevel: 'mild', preparationTime: 10, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400' },
  { name: 'Hakka Noodles', description: 'Stir-fried noodles with vegetables in Chinese sauces', price: 160, category: 'chinese', rating: 4.5, ratingCount: 167, orderCount: 623, todayOrderCount: 41, spiceLevel: 'medium', preparationTime: 15, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400' },
  { name: 'Chocolate Brownie', description: 'Warm fudgy brownie with vanilla ice cream', price: 120, category: 'desserts', rating: 4.9, ratingCount: 312, orderCount: 1456, todayOrderCount: 67, isBestSeller: true, isChefRecommended: true, spiceLevel: 'mild', preparationTime: 8, image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400' },
  { name: 'Fresh Lime Soda', description: 'Refreshing lime soda with mint and black salt', price: 60, category: 'drinks', rating: 4.4, ratingCount: 98, orderCount: 445, todayOrderCount: 56, spiceLevel: 'mild', preparationTime: 3, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400' },
  { name: 'Veg Combo Meal', description: 'Dal makhani + 2 roti + rice + salad + dessert', price: 250, category: 'combo', rating: 4.7, ratingCount: 189, orderCount: 789, todayOrderCount: 45, isTodaySpecial: true, spiceLevel: 'medium', preparationTime: 25, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400' },
  { name: 'Strawberry Ice Cream', description: 'Creamy strawberry ice cream with fresh berries', price: 90, category: 'ice-cream', rating: 4.6, ratingCount: 145, orderCount: 567, todayOrderCount: 78, spiceLevel: 'mild', preparationTime: 3, image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400' },
];

const tables = Array.from({ length: 12 }, (_, i) => ({
  tableNumber: `T${String(i + 1).padStart(2, '0')}`,
  capacity: i < 4 ? 2 : i < 8 ? 4 : 6,
  location: i < 6 ? 'indoor' : i < 10 ? 'outdoor' : 'rooftop',
  status: 'available',
}));

const offers = [
  { title: 'Weekend Special', description: '20% off on all orders above ₹500', code: 'WEEKEND20', discountType: 'percentage', discountValue: 20, minOrderAmount: 500, maxDiscount: 200, validFrom: new Date(), validTo: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), type: 'discount', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400' },
  { title: 'Festival Feast', description: 'Flat ₹100 off on combo meals', code: 'FEAST100', discountType: 'flat', discountValue: 100, minOrderAmount: 300, validFrom: new Date(), validTo: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), type: 'festival', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400' },
  { title: 'Happy Hours', description: '15% off between 3PM - 6PM', code: 'HAPPY15', discountType: 'percentage', discountValue: 15, minOrderAmount: 200, maxDiscount: 150, validFrom: new Date(), validTo: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), type: 'discount', image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400' },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await Promise.all([User.deleteMany(), Dish.deleteMany(), Table.deleteMany(), Banner.deleteMany(), Offer.deleteMany()]);
    console.log('Cleared existing data');

    await User.create([
      { name: 'Admin User', email: 'admin@hotel.com', password: 'admin123', role: 'admin', phone: '9999999999' },
      { name: 'John Customer', email: 'customer@hotel.com', password: 'customer123', role: 'customer', phone: '8888888888' },
      { name: 'Staff Member', email: 'staff@hotel.com', password: 'staff123', role: 'staff', phone: '7777777777' },
    ]);
    console.log('Users created');

    await Dish.insertMany(dishes);
    console.log('Dishes created');

    const QRCode = require('qrcode');
    const tableData = await Promise.all(tables.map(async (t) => {
      const qrUrl = `http://localhost:3000/order?table=${t.tableNumber}`;
      const qrCode = await QRCode.toDataURL(qrUrl);
      return { ...t, qrCode };
    }));
    await Table.insertMany(tableData);
    console.log('Tables created');

    await Offer.insertMany(offers);
    console.log('Offers created');

    console.log('\n✅ Seed completed!');
    console.log('Admin: admin@hotel.com / admin123');
    console.log('Customer: customer@hotel.com / customer123');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
