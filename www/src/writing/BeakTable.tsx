import { Table, TableCell, TableHeader } from '../../../src';

const beaks = [
  ['Button', 'Always', 'It’s offering you something to do.'],
  ['TextInput', 'While focused', 'It’s your turn, but only while you type.'],
  ['Select', 'Never', 'It has an eye that blinks.'],
];

/** The table on the text styles page. React, because Astro can't pass rows to a table that runs in the browser. */
export const BeakTable = () => (
  <Table caption="Where the beak is used">
    <thead>
      <tr>
        <TableHeader>Component</TableHeader>
        <TableHeader>Beak</TableHeader>
        <TableHeader>Why</TableHeader>
      </tr>
    </thead>
    <tbody>
      {beaks.map(([component, beak, why]) => (
        <tr key={component}>
          <TableHeader scope="row">{component}</TableHeader>
          <TableCell>{beak}</TableCell>
          <TableCell>{why}</TableCell>
        </tr>
      ))}
    </tbody>
  </Table>
);
