import { ExpenseTable } from '@/components/expense-table'
import { ExpenseForm, ExpenseFormSchema, type ExpenseFormValues } from '@/components/expense-form'
import { createFileRoute } from '@tanstack/react-router'
import { useForm } from "react-hook-form"

import { zodResolver } from "@hookform/resolvers/zod";
import type { Expense } from '@/types/expense'
import { gql, type TypedDocumentNode } from '@apollo/client'
import { useMutation, useQuery } from '@apollo/client/react'

type GetExpensesQuery = {
  expenses: {
    __typename: "Expense";
    id: string;
    description: string;
    amount: string;
    category: string;
  }[]
}

type GetExpensesQueryVariables = Record<string, never>;

export const Route = createFileRoute('/')({
  component: Index,
})

const GET_EXPENSES: TypedDocumentNode<
  GetExpensesQuery,
  GetExpensesQueryVariables
> = gql`
  query GetExpenses {
      expenses {
        id
        description
        amount
        category
      }
    }
`;

const CREATE_EXPENSE = gql`
  mutation CreateExpense($input: CreateExpenseInput!) {
    createExpense(input: $input) {
      id
      category
    }
  }
`

function Index() {
  const [mutate, { data: createResponse, loading: createLoading, error: createError }] = useMutation(CREATE_EXPENSE);

  console.log('Loading...', createLoading);
  console.log('Error...', createError);
  console.log('Data...', createResponse);

  const { error, data } = useQuery(GET_EXPENSES);
  const expenses = data?.expenses

  if (error) {
    console.log('Error while fetching expenses');
  }

  const form = useForm<ExpenseFormValues>({
    resolver: zodResolver(ExpenseFormSchema),
    defaultValues: {
      category: '',
      description: '',
      amount: ''
    },
  })

  function submitHandler(values: ExpenseFormValues) {
    const newExpense: Expense = {
      category: values.category,
      amount: values.amount,
      description: values.description
    }

    mutate({
      variables: {
        input: newExpense
      }
    })
    // setExpenses([...expenses, newExpense]);
  }

  return (
    <div className='flex flex-col h-screen w-full'>
      <div className="p-8 w-full flex-grow">
        <ExpenseTable expenses={expenses} />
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
