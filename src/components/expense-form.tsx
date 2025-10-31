import { Input } from './ui/input';
import { Button } from './ui/button';
import { Form } from './ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import * as z from "zod";
import { type UseFormReturn } from 'react-hook-form';
import { FormControl, FormField, FormItem } from './ui/form';
import type { Category } from '../../../vault-backend/src/types/graphql';

export const ExpenseFormSchema = z.object({
  categoryId: z.string().nonempty(),
  description: z.string(),
  amount: z.string()
});

export type ExpenseFormValues = z.infer<typeof ExpenseFormSchema>

export interface ExpenseFormProps {
  form: UseFormReturn<ExpenseFormValues>
  submit: (values: ExpenseFormValues) => void
  categories: Category[]
}

export const ExpenseForm = ({ form, submit, categories }: ExpenseFormProps) => {
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(submit)} className='flex w-full gap-2'>
        <FormField
          control={form.control}
          name="categoryId"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Select {...field} onValueChange={(value) => field.onChange(value)}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {
                      categories.map(category => (
                        <SelectItem key={category.name} value={category.id}>{category.name}</SelectItem>
                      ))
                    }
                  </SelectContent>
                </Select>
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem className='flex-1'>
              <FormControl>
                <Input
                  type="text"
                  placeholder="Description"
                  {...field}
                />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Amount"
                  className='w-[250px]'
                  {...field}
                />
              </FormControl>
            </FormItem>
          )}
        />

        <Button type='submit'>
          Save
        </Button>
      </form>
    </Form>
  )
}
