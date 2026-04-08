async function seedDatabase() {
  const User   = require('./models/User');
  const Snack  = require('./models/Snack');
  const bcrypt = require('bcryptjs');

  if (await User.countDocuments() > 0) {
    console.log('ℹ️  Database already seeded — skipping.');
    return;
  }

  console.log('🌱 Seeding demo data...');

  const demoUsers = [
    { collegeId:'CS22B001', name:'Arjun Kumar',   dept:'CSE',   room:'A-204', password:'1234' },
    { collegeId:'EC21B045', name:'Priya Sharma',  dept:'ECE',   room:'B-112', password:'1234' },
    { collegeId:'ME22A033', name:'Rahul Nair',    dept:'MECH',  room:'C-308', password:'1234' },
    { collegeId:'IT21C022', name:'Sneha Reddy',   dept:'IT',    room:'D-105', password:'1234' },
    { collegeId:'EE23D011', name:'Karthik Menon', dept:'EEE',   room:'A-310', password:'1234' },
    { collegeId:'CV22B078', name:'Divya Patel',   dept:'CIVIL', room:'C-201', password:'1234' },
    { collegeId:'ME21A056', name:'Aditya Singh',  dept:'MECH',  room:'B-404', password:'1234' },
  ];

  const created = [];

  for (const u of demoUsers) {
    const user = await User.create({
      ...u,
      password: await bcrypt.hash(u.password, 10)
    });
    created.push(user);
  }

  const getUser = (id) => created.find(x => x.collegeId === id);

  await Snack.insertMany([
    {
      name: 'Lays Magic Masala',
      cat: 'Chips & Crisps',
      price: 20,
      qty: 5,
      emoji: '🍟',
      desc: 'Unopened packet',
      ownerId: 'EC21B045',
      ownerName: getUser('EC21B045').name,
      ownerRoom: getUser('EC21B045').room
    },
    {
      name: 'Frooti Mango Juice',
      cat: 'Drinks & Juices',
      price: 20,
      qty: 6,
      emoji: '🥭',
      desc: 'Chilled, buy fast!',
      ownerId: 'EC21B045',
      ownerName: getUser('EC21B045').name,
      ownerRoom: getUser('EC21B045').room
    },
    {
      name: 'Dairy Milk Silk',
      cat: 'Chocolates',
      price: 55,
      qty: 2,
      emoji: '🍫',
      desc: 'Extra from care package',
      ownerId: 'ME22A033',
      ownerName: getUser('ME22A033').name,
      ownerRoom: getUser('ME22A033').room
    },
    {
      name: 'Maggi Masala Noodles',
      cat: 'Instant Noodles',
      price: 15,
      qty: 8,
      emoji: '🍜',
      desc: 'Masala flavour, sealed',
      ownerId: 'ME22A033',
      ownerName: getUser('ME22A033').name,
      ownerRoom: getUser('ME22A033').room
    },
    {
      name: 'Oreo Chocolate Cream',
      cat: 'Biscuits & Cookies',
      price: 30,
      qty: 5,
      emoji: '🖤',
      desc: 'Classic Oreos, sealed',
      ownerId: 'EE23D011',
      ownerName: getUser('EE23D011').name,
      ownerRoom: getUser('EE23D011').room
    }
  ]);

  console.log('✅ Seeded users and snacks successfully!');
}