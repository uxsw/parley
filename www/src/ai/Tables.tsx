import { Link, Table, TableCell, TableHeader } from '../../../src';

export interface Risk {
  risk: string;
  usually: string;
  parley: string;
  proof: { label: string; href: string };
}

export const Risks = ({ risks }: { risks: Risk[] }) => (
  <Table caption="What can go wrong, and what stops it" hideCaption>
    <thead>
      <tr>
        <TableHeader>The risk</TableHeader>
        <TableHeader>What usually happens</TableHeader>
        <TableHeader>What Parley does</TableHeader>
        <TableHeader>See for yourself</TableHeader>
      </tr>
    </thead>
    <tbody>
      {risks.map(({ risk, usually, parley, proof }) => (
        <tr key={risk}>
          <TableHeader scope="row">{risk}</TableHeader>
          <TableCell>{usually}</TableCell>
          <TableCell>{parley}</TableCell>
          <TableCell>
            <Link href={proof.href}>{proof.label}</Link>
          </TableCell>
        </tr>
      ))}
    </tbody>
  </Table>
);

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
