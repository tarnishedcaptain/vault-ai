import { Tag } from "lucide-react"
import type { Category } from "../../../../vault-backend/src/types/graphql"

export interface CategoryItemProps {
  category: Category
}

export const CategoryItem = ({ category }: CategoryItemProps) => {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-50 transition-colors group-hover:bg-gray-100">
        <Tag className="h-6 w-6 text-gray-600" />
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-semibold text-gray-900 truncate">
          {category.name}
        </h3>
        {category.description && (
          <p className="mt-1 text-sm text-gray-500 line-clamp-2">
            {category.description}
          </p>
        )}
      </div>
    </div>
  )
}
