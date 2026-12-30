import { Button, Link, Stack, Table, TableCell, TableHeader } from '../../../src';

interface Invoice {
  id: string;
  customer: string;
  due: string;
  amount: string;
}

export function UnpaidInvoices({
  invoices,
  onRemind,
}: {
  invoices: Invoice[];
  onRemind: (id: string) => void;
}) {
  return (
    <Stack as="section">
      <h2>Unpaid invoices</h2>
      <Table caption="Unpaid invoices" hideCaption>
        <thead>
          <tr>
            <TableHeader>Invoice</TableHeader>
            <TableHeader>Customer</TableHeader>
            <TableHeader>Due</TableHeader>
            <TableHeader numeric>Amount (£)</TableHeader>
            <TableHeader>Actions</TableHeader>
          </tr>
        </thead>
        <tbody>
          {invoices.map(({ id, customer, due, amount }) => (
            <tr key={id}>
              <TableHeader scope="row">
                <Link href={`/invoices/${id}`}>{id}</Link>
              </TableHeader>
              <TableCell>{customer}</TableCell>
              <TableCell>{due}</TableCell>
              <TableCell numeric>{amount}</TableCell>
              <TableCell>
                <Button size="sm" variant="tertiary" onClick={() => onRemind(id)}>
                  Send reminder<span className="pl-visually-hidden"> for {id}</span>
                </Button>
              </TableCell>
            </tr>
          ))}
        </tbody>
      </Table>
    </Stack>
  );
}
