import { ExpenseTable } from '../components/expense-table.tsx'
import { ExpenseForm, ExpenseFormSchema, type ExpenseFormValues } from '../components/expense-form.tsx'
import { createFileRoute, useRouter } from '@tanstack/react-router'
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from '@apollo/client/react'
import { GET_EXPENSES } from '../graphql/queries/expense.query.ts'
import { CREATE_EXPENSE } from '../graphql/mutations/expense.mutation.ts';

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  const router = useRouter();
  const { data: expenseData } = useQuery(GET_EXPENSES);
  const [createExpense] = useMutation(CREATE_EXPENSE)

  const form = useForm<ExpenseFormValues>({
    resolver: zodResolver(ExpenseFormSchema),
    defaultValues: {
      category: '',
      description: '',
      amount: ''
    },
  })

  async function submitHandler(values: ExpenseFormValues) {
    await createExpense({
      variables: {
        input: {
          category: values.category,
          amount: values.amount,
          description: values.description
        }

      }
    })

    await router.invalidate();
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
        />
      </div>
    </div>
  )
}
