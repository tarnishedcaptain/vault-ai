import { graphql } from "../../generated/gql";

export const GET_CATEGORIES = graphql(`
  query GetCategories {
    categories {
      __typename
      id
      name
      description
    }
  }
`)
