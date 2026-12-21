"use client"

import { useDeferredValue, useMemo, useState } from "react"
import { searchProducts } from "@/lib/search"

export function useProductSearch(initial = "", limit = 6) {
  const [query, setQuery] = useState(initial)
  const deferred = useDeferredValue(query)
  const results = useMemo(() => searchProducts(deferred, limit), [deferred, limit])
  return { query, setQuery, results, hasQuery: deferred.trim().length > 0 }
}
