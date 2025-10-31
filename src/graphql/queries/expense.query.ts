import { graphql } from '../../generated/gql'

export const GET_EXPENSES = graphql(`
  query GetExpenses {
    expenses {
      __typename
      id
      description
      amount
      category {
        id
        name
      }
    }
  }
`)
