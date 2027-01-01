import { Link, Table, TableCell, TableHeader } from '../../../src';

export interface Gap {
  missing: string;
  where: string;
  next: string;
}

/** What Parley still can't do. */
export const Gaps = ({ gaps }: { gaps: Gap[] }) => (
  <Table caption="What Parley is still missing" hideCaption>
    <thead>
      <tr>
        <TableHeader>What’s missing</TableHeader>
        <TableHeader>Where it came up</TableHeader>
        <TableHeader>What happens next</TableHeader>
      </tr>
    </thead>
    <tbody>
      {gaps.map(({ missing, where, next }) => (
        <tr key={missing}>
          <TableHeader scope="row">{missing}</TableHeader>
          <TableCell>{where}</TableCell>
          <TableCell>{next}</TableCell>
        </tr>
      ))}
    </tbody>
  </Table>
);

interface FilledProps {
  filled: { gap: string; name: string; href: string }[];
}

/** Components that started as gaps. Table is one of them, so they're shown in a Table. */
export const Filled = ({ filled }: FilledProps) => (
  <Table caption="Gaps that became components" hideCaption>
    <thead>
      <tr>
        <TableHeader>What was missing</TableHeader>
        <TableHeader>Parley now has</TableHeader>
      </tr>
    </thead>
    <tbody>
      {filled.map(({ gap, name, href }) => (
        <tr key={name}>
          <TableHeader scope="row">{gap}</TableHeader>
          <TableCell>
            <Link href={href}>{name}</Link>
          </TableCell>
        </tr>
      ))}
    </tbody>
  </Table>
);
