import { Table, TableCell, TableHeader } from '../../../src';

export interface Gap {
  found: string;
  here: string;
  next: string;
}

export const Gaps = ({ gaps }: { gaps: Gap[] }) => (
  <Table caption="What Parley was missing for this page" hideCaption>
    <thead>
      <tr>
        <TableHeader>What was missing</TableHeader>
        <TableHeader>What we did here</TableHeader>
        <TableHeader>What happens next</TableHeader>
      </tr>
    </thead>
    <tbody>
      {gaps.map(({ found, here, next }) => (
        <tr key={found}>
          <TableHeader scope="row">{found}</TableHeader>
          <TableCell>{here}</TableCell>
          <TableCell>{next}</TableCell>
        </tr>
      ))}
    </tbody>
  </Table>
);
