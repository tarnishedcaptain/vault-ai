import { ExpenseTable } from '../components/expense-table.tsx'
import { ExpenseForm, ExpenseFormSchema, type ExpenseFormValues } from '../components/expense-form.tsx'
import { createFileRoute } from '@tanstack/react-router'
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from '@apollo/client/react'
import { GET_EXPENSES } from '../graphql/queries/expense.query.ts'
import { CREATE_EXPENSE } from '../graphql/mutations/expense.mutation.ts';
import { GET_CATEGORIES } from '../graphql/queries/category.query.ts';

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  const { data: expenseData } = useQuery(GET_EXPENSES);
  const { data: categoriesData } = useQuery(GET_CATEGORIES);

  const [createExpense] = useMutation(CREATE_EXPENSE, {
    refetchQueries: [
      { query: GET_EXPENSES }
    ]
  })

  const form = useForm<ExpenseFormValues>({
    resolver: zodResolver(ExpenseFormSchema),
    defaultValues: {
      categoryId: '',
      description: '',
      amount: ''
    },
  })

  async function submitHandler(values: ExpenseFormValues) {
    await createExpense({
      variables: {
        input: {
          categoryId: values.categoryId,
          amount: values.amount,
          description: values.description
        }
      }
    })

    form.reset();
  }

  return (
    <div className='flex flex-col h-screen w-full'>
      <div className="p-8 w-full flex-grow">
        <ExpenseTable expenses={expenseData?.expenses ?? []} />
      </div>
      <div className='p-8 w-full'>
        <ExpenseForm
          form={form}
          submit={submitHandler}
          categories={categoriesData?.categories ?? []}
        />
      </div>
    </div>
  )
}
