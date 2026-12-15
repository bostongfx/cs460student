import { Suspense } from "react";
import { EditorContent } from "@/components/editor-content";

export default function Editor() {
  return <Suspense fallback={<main id="main-content">Loading editor…</main>}><EditorContent /></Suspense>;
}
