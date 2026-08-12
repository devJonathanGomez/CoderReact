import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { db } from "./firebase";

export async function getProducts(categoryId) {
  const productsRef = collection(db, "products");
  const productsQuery = categoryId
    ? query(productsRef, where("category", "==", categoryId))
    : productsRef;
  const snapshot = await getDocs(productsQuery);
  return snapshot.docs.map((product) => ({
    id: product.id,
    ...product.data(),
  }));
}

export async function getProduct(itemId) {
  const snapshot = await getDoc(doc(db, "products", itemId));
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}
