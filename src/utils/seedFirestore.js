// One-time helper to push local sample data into Firestore.
// Run this once from the browser console, then delete this file.

import { collection, addDoc, getDocs, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase/firebaseConfig'
import menuData from '../data/menuData'
import blogData from '../data/blogData'

export async function seedMenuItems() {
  const existing = await getDocs(collection(db, 'menuItems'))
  if (!existing.empty) {
    console.warn('menuItems already has documents — aborting to avoid duplicates.')
    return
  }
  for (const item of menuData) {
    await addDoc(collection(db, 'menuItems'), {
      name: item.name,
      category: item.category,
      description: item.description,
      price: item.price,
      image: item.image,
      featured: !!item.popular,
      createdAt: serverTimestamp(),
    })
  }
  console.log('Menu items seeded.')
}

export async function seedBlogPosts() {
  const existing = await getDocs(collection(db, 'blogPosts'))
  if (!existing.empty) {
    console.warn('blogPosts already has documents — aborting to avoid duplicates.')
    return
  }
  for (const post of blogData) {
    await addDoc(collection(db, 'blogPosts'), {
      title: post.title,
      category: post.category,
      description: post.excerpt,
      content: post.content,
      image: post.image,
      author: 'Brew Haven Team',
      date: post.date,
      createdAt: serverTimestamp(),
    })
  }
  console.log('Blog posts seeded.')
}
