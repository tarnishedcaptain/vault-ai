import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "./ui/table"

export const ExpenseTable = () => {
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
        <TableRow>
          <TableCell className="text-normal font-medium">🚕 Transportation</TableCell>
          <TableCell>300 AMD</TableCell>
          <TableCell>Called Yandex in middle of night</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}
