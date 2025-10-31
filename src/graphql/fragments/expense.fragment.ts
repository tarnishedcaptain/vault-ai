import { graphql } from '../../generated/gql'

export const EXPENSE_FIELDS = graphql(`
  fragment ExpenseFields on Expense {
    id
    description
    amount
    category {
      id
      name
    }
  }
`);
