import { Suspense } from "react";
import type { Metadata } from "next";
import SearchView from "./SearchView";

export const metadata: Metadata = { title: "بحث" };
export default function Page() { return <Suspense><SearchView /></Suspense>; }
