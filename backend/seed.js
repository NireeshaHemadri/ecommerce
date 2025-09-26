require('dotenv').config();
const connectDB = require('./config/db');
const Product = require('./models/Product');
const User = require('./models/User');

const products = [
  { name: 'T-Shirt', slug: 't-shirt', description: 'Nice cotton t-shirt', price: 19.99, category: 'clothing', images: ['https://res.cloudinary.com/dmh2yec9n/image/upload/v1758622282/hemptique-hemp-crew-neck-t-shirt-black_ru03ut.jpg'], countInStock: 50 },
  { name: 'Running Shoes', slug: 'running-shoes', description: 'Comfortable shoes', price: 59.99, category: 'shoes', images: ['https://res.cloudinary.com/dmh2yec9n/image/upload/v1758622252/1741716872-puma-foreverrun-nitro-2-67d07d7915584_lzmips.jpg'], countInStock: 20 },
  { name: 'Shirt', slug: 'shirt', description: 'Pure White-shirt', price: 29.99, category: 'clothing', images: ['https://res.cloudinary.com/dmh2yec9n/image/upload/v1758622358/elite-white-shirt-3_ryc1cn.jpg'], countInStock: 160 },
  { name: 'Denim',slug: 'denim', description: 'Trendy Blue Denim', price: 25.99, category: 'clothing', images: ['https://res.cloudinary.com/dmh2yec9n/image/upload/v1758622397/1736785218-whistles-jeans-67853d37e724a.jpg_ymb2hj.jpg'], countInStock: 200 },
  { name: 'Earbuds',slug: 'earbuds', description: 'ANC embedded Ear Buds', price: 50.00, category: 'Audio', images: ['https://res.cloudinary.com/dmh2yec9n/image/upload/v1758622523/studiobudsplus-blackgold-01_jrhgud.jpg'], countInStock: 150 },
  { name: 'One Plus Nord CE5',slug: 'one-plus-nord-ce5', description: 'Blue 128GB,8GB', price: 249.99, category: 'Mobile', images: ['https://res.cloudinary.com/dmh2yec9n/image/upload/v1758622814/316549_0_muc9qf_jfcann.png'], countInStock: 25 },
  { name: 'Fast track Watch', slug: 'fast-track-watch',description: 'Fitness Tracker included', price: 120.99, category: 'Accessories', images: ['https://res.cloudinary.com/dmh2yec9n/image/upload/v1758622456/S300868061_1_zzubdp.jpg'], countInStock: 80 },
  { name: 'Black Kurta', slug: 'black-kurta',description: 'cotton blended', price: 14.99, category: 'clothing', images: ['https://res.cloudinary.com/dmh2yec9n/image/upload/v1758622482/3_9b6c812c-e6c3-4997-9e60-69fcba016799_kpxqqs.jpg'], countInStock: 30 },
  { name: 'Hand bag', slug: 'hand-bag',description: 'Leather bag', price: 99.99, category: 'Accessories', images: ['https://res.cloudinary.com/dmh2yec9n/image/upload/v1758622505/h791ce657382c4f3c86b24bf501428_1800x1800_rqoa7t.jpg'], countInStock: 100 }
];

const seed = async () => {
  await connectDB();
  await Product.deleteMany();
  await User.deleteMany();
  await Product.insertMany(products);
  await User.create({ name: 'Admin', email: 'admin@example.com', password: 'password', isAdmin: true });
  console.log('Seed done');
  process.exit();
};
seed();
