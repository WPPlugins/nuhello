import type { IBrandHealthCategoryScore } from '@plugins/types/brand-health'
import { ScoreCard } from '@plugins/ui/score-card'

interface IBrandHealthCategoriesProps {
  categories: IBrandHealthCategoryScore[]
}

function toScoreCategory(category: IBrandHealthCategoryScore) {
  return { key: category.name, label: category.name, score: category.score }
}

export function BrandHealthCategories({ categories }: IBrandHealthCategoriesProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {categories.map((category) => (
        <ScoreCard key={category.name} category={toScoreCategory(category)} />
      ))}
    </div>
  )
}
