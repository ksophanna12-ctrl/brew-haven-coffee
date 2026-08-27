// One-time bulk upload script for Brew Haven Coffee.
//
// This adds all sample menuItems and blogPosts documents to Firestore
// in one run, instead of typing each one by hand in the console.
//
// IMPORTANT: Firestore security rules currently block writes from the
// client SDK (allow write: if false). Before running this script, you
// must temporarily change the rules to allow writes, then change them
// back afterwards. See the instructions that came with this script.
//
// Usage:
//   node scripts/seedFirestore.mjs

import { initializeApp } from 'firebase/app'
import {
  getFirestore,
  collection,
  addDoc,
  Timestamp,
} from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyCCGBwSFzT0le1_fsoTXOyrh8XaJm8_COk',
  authDomain: 'brew-haven-coffee.firebaseapp.com',
  projectId: 'brew-haven-coffee',
  storageBucket: 'brew-haven-coffee.firebasestorage.app',
  messagingSenderId: '539716133499',
  appId: '1:539716133499:web:d4554a16b01d07c238b8de',
  measurementId: 'G-WTTBRW59N7',
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

const menuItems = [
  {
    name: 'Cappuccino',
    category: 'Hot Coffee',
    price: '$4.50',
    description: 'Espresso topped with steamed milk and a thick layer of foam.',
    image:
      'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80',
    featured: true,
  },
  {
    name: 'Caffè Latte',
    category: 'Hot Coffee',
    price: '$4.80',
    description: 'Smooth espresso balanced with silky steamed milk.',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
    featured: true,
  },
  {
    name: 'Americano',
    category: 'Hot Coffee',
    price: '$3.50',
    description: 'Rich espresso diluted with hot water for a lighter body.',
    image:
      'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=600&q=80',
    featured: true,
  },
  {
    name: 'Caramel Macchiato',
    category: 'Hot Coffee',
    price: '$5.20',
    description: 'Espresso marked with vanilla, milk, and caramel drizzle.',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80&sat=-20',
    featured: true,
  },
  {
    name: 'Mocha',
    category: 'Hot Coffee',
    price: '$5.00',
    description: 'A rich blend of espresso, chocolate, and steamed milk.',
    image:
      'https://images.unsplash.com/photo-1578374173705-969cbe6f2d6b?auto=format&fit=crop&w=600&q=80',
    featured: true,
  },
  {
    name: 'Espresso',
    category: 'Hot Coffee',
    price: '$3.00',
    description: 'A rich and bold concentrated shot of pure coffee.',
    image:
      'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
  {
    name: 'Iced Coffee',
    category: 'Iced Coffee',
    price: '$4.20',
    description: 'Chilled, refreshing coffee served over ice.',
    image:
      'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80',
    featured: true,
  },
  {
    name: 'Iced Latte',
    category: 'Iced Coffee',
    price: '$4.90',
    description: 'Espresso and cold milk served over ice for a smooth sip.',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80&sat=20',
    featured: false,
  },
  {
    name: 'Cold Brew',
    category: 'Iced Coffee',
    price: '$4.60',
    description: 'Slow-steeped for 18 hours for a smooth, low-acid taste.',
    image:
      'https://images.unsplash.com/photo-1517705008128-361805f42e07?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
  {
    name: 'Green Tea',
    category: 'Tea',
    price: '$3.20',
    description: 'A light, calming tea with delicate grassy notes.',
    image:
      'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
  {
    name: 'Chai Latte',
    category: 'Tea',
    price: '$4.30',
    description: 'Spiced black tea blended with steamed milk and honey.',
    image:
      'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
  {
    name: 'Mango Smoothie',
    category: 'Smoothies',
    price: '$5.50',
    description: 'A tropical blend of ripe mango, yogurt, and ice.',
    image:
      'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
  {
    name: 'Berry Smoothie',
    category: 'Smoothies',
    price: '$5.80',
    description: 'Mixed berries blended with yogurt for a fruity refresh.',
    image:
      'https://images.unsplash.com/photo-1553530666-ba11a90bb0ae?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
  {
    name: 'Chocolate Cake',
    category: 'Cakes',
    price: '$4.90',
    description: 'A rich, moist slice of layered chocolate cake.',
    image:
      'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
  {
    name: 'Blueberry Muffin',
    category: 'Snacks',
    price: '$3.50',
    description: 'Freshly baked muffin loaded with juicy blueberries.',
    image:
      'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
]

const blogPosts = [
  {
    title: 'The Art of Latte Art: Getting Started at Home',
    category: 'Coffee',
    date: 'August 12, 2026',
    author: 'Brew Haven Team',
    description:
      'Latte art looks intimidating, but a few simple habits can get you pouring hearts and rosettas in no time.',
    content:
      'Latte art starts long before the pour - it begins with properly steamed milk. Aim for a smooth, glossy microfoam with no large bubbles, and keep the milk temperature around 60-65C for the best texture.\n\nOnce your espresso is pulled, start pouring from a height to mix the milk into the crema, then lower the pitcher close to the surface as you build your pattern. Small wrist movements create the classic heart and rosetta shapes.\n\nLike any skill, latte art takes practice. Start with a simple heart, get comfortable with your pour speed, and build up to more advanced patterns over time.',
    image:
      'https://images.unsplash.com/photo-1442550528053-c431ecb55510?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: '5 Tips for the Perfect Pour-Over',
    category: 'Brewing Tips',
    date: 'August 5, 2026',
    author: 'Brew Haven Team',
    description:
      'Small adjustments to grind size, water temperature, and pour technique can transform your pour-over coffee.',
    content:
      'Start with a medium-coarse grind - too fine and your coffee will taste bitter and over-extracted, too coarse and it will taste weak and sour.\n\nWater temperature matters more than most people think. Aim for 90-96C, just off a rolling boil, for the best extraction.\n\nPour in slow, controlled circles rather than one continuous stream. This helps saturate the grounds evenly and brings out balanced flavor in every cup.',
    image:
      'https://images.unsplash.com/photo-1509785307050-d4066910ec1e?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Brew Haven Wins Local Cafe of the Year',
    category: 'Cafe News',
    date: 'July 28, 2026',
    author: 'Brew Haven Team',
    description:
      'We are honored to be recognized by the local community association for our coffee and hospitality.',
    content:
      'We are thrilled to share that Brew Haven Coffee has been awarded Local Cafe of the Year by the community business association.\n\nThis recognition belongs to our incredible team and, most importantly, to our loyal customers who have supported us since day one.\n\nTo celebrate, we will be offering a special discount on all hot coffee drinks throughout the coming week - come say hello!',
    image:
      'https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'How to Make an Iced Caramel Macchiato at Home',
    category: 'Recipes',
    date: 'July 20, 2026',
    author: 'Brew Haven Team',
    description:
      'Recreate our best-selling iced caramel macchiato with this simple step-by-step recipe.',
    content:
      'Start by pouring cold milk into a glass filled with ice, leaving room at the top for espresso.\n\nPull two shots of espresso and let them pour over the milk instead of stirring - this creates the signature layered look.\n\nFinish with a generous drizzle of caramel sauce on top, and stir gently right before your first sip for that perfect balance.',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Why Slow Mornings Matter',
    category: 'Lifestyle',
    date: 'July 10, 2026',
    author: 'Brew Haven Team',
    description:
      'In a fast-paced world, a slow morning with a good cup of coffee can reset your whole day.',
    content:
      'Mornings often get rushed, but taking even ten quiet minutes with your coffee can lower stress and improve focus for the rest of the day.\n\nTry leaving your phone in another room while you brew and drink your first cup. Notice the aroma, the warmth of the mug, and the quiet before the day begins.\n\nA slower morning routine is a small habit that pays off in a calmer, more intentional day.',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Understanding Coffee Bean Origins',
    category: 'Coffee',
    date: 'June 30, 2026',
    author: 'Brew Haven Team',
    description:
      'From Ethiopia to Colombia, where your beans are grown shapes everything about their flavor.',
    content:
      'Coffee grown at higher altitudes tends to develop more complex acidity and flavor, while lower-altitude beans are often milder and sweeter.\n\nEthiopian beans are known for their bright, fruity, and floral notes, while Colombian beans often bring a balanced, nutty sweetness.\n\nUnderstanding origin helps you choose beans that match your taste - and it is part of why we rotate single-origin options on our menu.',
    image:
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Cold Brew vs Iced Coffee: What is the Difference?',
    category: 'Brewing Tips',
    date: 'June 18, 2026',
    author: 'Brew Haven Team',
    description:
      'They might look similar in the glass, but cold brew and iced coffee are brewed in very different ways.',
    content:
      'Iced coffee is brewed hot, like regular coffee, and then cooled down and served over ice.\n\nCold brew is steeped in cold water for 12-18 hours, resulting in a smoother, less acidic flavor.\n\nBoth are refreshing, but if you prefer a bolder, sharper taste, iced coffee is for you - for something smoother, reach for cold brew.',
    image:
      'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'New Seasonal Menu Launching This Month',
    category: 'Cafe News',
    date: 'June 5, 2026',
    author: 'Brew Haven Team',
    description:
      'We are introducing new seasonal drinks and pastries - here is a first look at what is coming.',
    content:
      'This season, we are introducing a spiced honey latte, a brown sugar oat cold brew, and a new lineup of house-made pastries.\n\nAll seasonal drinks are crafted using the same quality beans and ingredients you already know, with flavors inspired by the season.\n\nThe new menu launches later this month - keep an eye on our social pages and in-store announcements for the exact date.',
    image:
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80',
  },
]

async function seed() {
  console.log(`Uploading ${menuItems.length} menu items...`)
  for (let i = 0; i < menuItems.length; i += 1) {
    const item = menuItems[i]
    await addDoc(collection(db, 'menuItems'), {
      ...item,
      createdAt: Timestamp.fromDate(new Date(Date.now() + i * 1000)),
    })
    console.log(`  - ${item.name}`)
  }

  console.log(`Uploading ${blogPosts.length} blog posts...`)
  for (let i = 0; i < blogPosts.length; i += 1) {
    const post = blogPosts[i]
    await addDoc(collection(db, 'blogPosts'), {
      ...post,
      createdAt: Timestamp.fromDate(new Date(Date.now() - i * 60000)),
    })
    console.log(`  - ${post.title}`)
  }

  console.log('Done! Remember to set your Firestore rules back to:')
  console.log('  allow write: if false;')
  console.log('for both menuItems and blogPosts.')
  process.exit(0)
}

seed().catch((err) => {
  console.error('Seeding failed:', err)
  process.exit(1)
})
