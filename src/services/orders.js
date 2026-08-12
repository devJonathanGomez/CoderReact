import { collection, doc, runTransaction, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

export async function createOrder(order) {
  return runTransaction(db, async (transaction) => {
    const productsCol = collection(db, "products");

    // Prepare refs for all items
    const productRefs = order.items.map((it) => doc(productsCol, it.productId));

    // 1) Read all product docs first
    const snaps = await Promise.all(productRefs.map((ref) => transaction.get(ref)));

    // 2) Validate existence and stock
    for (let i = 0; i < snaps.length; i++) {
      const snap = snaps[i];
      const item = order.items[i];
      if (!snap.exists()) {
        const err = new Error(`Producto no encontrado: ${item.productId}`);
        err.code = "PRODUCT_NOT_FOUND";
        throw err;
      }
      const currentStock = snap.data().stock ?? 0;
      if (currentStock < item.quantity) {
        const err = new Error(`Stock insuficiente para ${item.title}`);
        err.code = "INSUFFICIENT_STOCK";
        throw err;
      }
    }

    // 3) Perform updates (writes)
    for (let i = 0; i < productRefs.length; i++) {
      const snap = snaps[i];
      const item = order.items[i];
      const currentStock = snap.data().stock ?? 0;
      transaction.update(productRefs[i], { stock: currentStock - item.quantity });
    }

    // 4) Create the order document
    const orderRef = doc(collection(db, "orders"));
    transaction.set(orderRef, { ...order, createdAt: serverTimestamp() });
    return orderRef.id;
  });
}
