import { graphql } from '../../generated/gql'

export const CREATE_EXPENSE = graphql(`
  mutation CreateExpense($input: CreateExpenseInput!) {
    createExpense(input: $input) {
      ...ExpenseFields
    }
  }
`)
