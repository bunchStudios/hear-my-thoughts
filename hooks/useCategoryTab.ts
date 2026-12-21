"use client"

import { useState } from "react"
import type { Category } from "@/lib/catalog"

export function useCategoryTab(initial: Category) {
  const [active, setActive] = useState<Category>(initial)
  return { active, setActive }
}
