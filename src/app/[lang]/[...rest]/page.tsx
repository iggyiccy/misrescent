import { notFound } from 'next/navigation'

// Any path under a locale that no other route claims is a 404 rendered inside
// that locale's layout.
export default function CatchAll() {
  notFound()
}
