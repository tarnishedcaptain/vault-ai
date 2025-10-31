import { graphql } from "../../generated/gql";

export const CATEGORY_FIELDS = graphql(`
  fragment CategoryFields on Category {
    id
    name
    description
  }
`)
