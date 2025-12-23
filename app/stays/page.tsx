import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../lib/firebase";
import StaysClient from "./stays-client";

export const dynamic = "force-dynamic";

export default async function Page() {
  const q = query(collection(db, "stays"), where("active", "==", true));
  const snap = await getDocs(q);

  const stays = snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as any),
  }));

  return <StaysClient stays={stays} />;
}
