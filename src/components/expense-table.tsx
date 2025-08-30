import type { Expense } from "@/types/record"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "./ui/table"

interface ExpenseTableProps {
  expenses: Expense[]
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
          expenses.map(expense => (
            <TableRow>
              <TableRow>
                <TableCell className="text-normal font-medium">{expense.category}</TableCell>
                <TableCell>{expense.amount}</TableCell>
                <TableCell>{expense.description}</TableCell>
              </TableRow>
            </TableRow>
          ))
        }
      </TableBody>
    </Table>
  )
}
