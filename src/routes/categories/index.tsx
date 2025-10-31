import { CategoryItem } from '@/components/category/category-item';
import { GET_CATEGORIES } from '@/graphql/queries/category.query';
import { useQuery } from '@apollo/client/react';
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/categories/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data: categoriesData } = useQuery(GET_CATEGORIES);
  return (
    <div className='w-full p-4'>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
        {
          categoriesData?.categories?.map(category => (
            <CategoryItem key={category.id} category={category} />
          ))
        }
      </div>
    </div>
  );
}
