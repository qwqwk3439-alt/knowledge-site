export interface Category {
  id: string
  name: string
  slug: string
  description: string
  icon: string
  order: number
}

export interface Subcategory {
  id: string
  category_id: string
  name: string
  slug: string
  description: string
  order: number
  category?: Category
}

export interface Post {
  id: string
  subcategory_id: string
  title: string
  slug: string
  content: string
  summary: string
  tags: string[]
  view_count: number
  created_at: string
  updated_at: string
  subcategory?: Subcategory & { category?: Category }
}
