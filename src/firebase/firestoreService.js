// Firestore data access for Brew Haven Coffee.
// Centralizes all reads/writes so pages do not talk to Firestore directly.

import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from './firebaseConfig'

// ---------- Menu Items ----------

export async function getMenuItems() {
  const menuRef = collection(db, 'menuItems')
  const menuQuery = query(menuRef, orderBy('createdAt', 'asc'))
  const snapshot = await getDocs(menuQuery)
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }))
}

// ---------- Blog Posts ----------

export async function getBlogPosts() {
  const blogRef = collection(db, 'blogPosts')
  const blogQuery = query(blogRef, orderBy('createdAt', 'desc'))
  const snapshot = await getDocs(blogQuery)
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }))
}

// ---------- Contact Messages ----------
// Ready for when the Contact page form is wired up.
// Usage: await addContactMessage({ name, email, message })

export async function addContactMessage({ name, email, message }) {
  const contactRef = collection(db, 'contactMessages')
  return addDoc(contactRef, {
    name,
    email,
    message,
    createdAt: serverTimestamp(),
  })
}

// ---------- Orders ----------
// Scaffolded for future checkout functionality. Not wired to any UI yet,
// since payment processing is out of scope for now.
// Usage: await addOrder({ items, total, customerName, customerEmail })

export async function addOrder(orderData) {
  const ordersRef = collection(db, 'orders')
  return addDoc(ordersRef, {
    ...orderData,
    status: 'pending',
    createdAt: serverTimestamp(),
  })
}
