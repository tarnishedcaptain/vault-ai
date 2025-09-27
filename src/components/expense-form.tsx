import { Input } from './ui/input';
import { Button } from './ui/button';
import { Form } from './ui/form';
import { categories } from "@/constants";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

import * as z from "zod";
import { type UseFormReturn } from 'react-hook-form';
import { FormControl, FormField, FormItem } from './ui/form';

export const ExpenseFormSchema = z.object({
  category: z.string().nonempty(),
  description: z.string(),
  amount: z.string()
});

export type ExpenseFormValues = z.infer<typeof ExpenseFormSchema>

export interface ExpenseFormProps {
  form: UseFormReturn<ExpenseFormValues>
  submit: (values: ExpenseFormValues) => void
}

export const ExpenseForm = ({ form, submit }: ExpenseFormProps) => {
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(submit)} className='flex w-full gap-2'>
        <FormField
          control={form.control}
          name="category"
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
                        <SelectItem key={category.title} value={category.value}>{category.title}</SelectItem>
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

        <Button>
          Save
        </Button>
      </form>
    </Form>
  )
}
