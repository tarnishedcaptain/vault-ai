import { ExpenseTable } from '@/components/expense-table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { categories } from '@/constants'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  const [expenses, setExpenses] = useState([]);

  return (
    <div className='flex flex-col h-screen w-full'>
      <div className="p-8 w-full flex-grow">
        <ExpenseTable expenses={expenses} />
      </div>
      <div className='p-8 w-full flex gap-2'>
        <Select>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {
              categories.map(category => (
                <SelectItem value={category.value}>{category.title}</SelectItem>
              ))
            }
          </SelectContent>
        </Select>
        <Input type="text" placeholder="Description" />
        <Input type="number" placeholder="Amount" min={0} className='w-[250px]' />
        <Button>
          Save
        </Button>
      </div>
    </div>
  )
}
