import type { Expense } from "../../../vault-backend/src/types/graphql"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "./ui/table"
import { categories } from "@/constants"

interface ExpenseTableProps {
  expenses: (Expense | null)[] | undefined
}

export const ExpenseTable = ({ expenses }: ExpenseTableProps) => {
  return (
    <Table className="text-base">
      <TableCaption>A list of your recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-80">Category</TableHead>
          <TableHead className="w-64">Amount</TableHead>
          <TableHead className="flex-1">Description</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {
          expenses && expenses.map(expense => (
            <TableRow key={expense?.id}>
              <TableCell className="text-normal font-medium">{categories.find(category => category.value === expense?.category)?.title}</TableCell>
              <TableCell>{expense?.amount}</TableCell>
              <TableCell>{expense?.description}</TableCell>
            </TableRow>
          ))
        }
      </TableBody>
    </Table>
  )
}
