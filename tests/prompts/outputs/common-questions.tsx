// Baseline output for tests/prompts/common-questions.json (written by Claude from parley.md).
import { Accordion, AccordionItem, Stack } from 'parley';

const questions = [
  {
    title: 'Changing a delivery date',
    answer: 'You can change the date until the day before delivery, from the order’s page.',
  },
  { title: 'Delivery costs', answer: 'Delivery is £4, or free on orders over £50.' },
  { title: 'Delivery outside the UK', answer: 'We deliver to Ireland, France and Germany.' },
  { title: 'Returning something', answer: 'Send it back within 30 days for a full refund.' },
  { title: 'Items that arrive damaged', answer: 'Send us a photo and we’ll replace it.' },
  { title: 'Ways to pay', answer: 'We take cards, Apple Pay and Google Pay.' },
  { title: 'Paying in instalments', answer: 'Orders over £100 can be split into three payments.' },
  { title: 'Cancelling an order', answer: 'You can cancel until we’ve packed it.' },
];

export function CommonQuestions() {
  return (
    <Stack as="section" aria-labelledby="common-questions">
      <h2 id="common-questions">Common questions</h2>
      <Accordion openAllButton>
        {questions.map(({ title, answer }) => (
          <AccordionItem key={title} title={title}>
            <p>{answer}</p>
          </AccordionItem>
        ))}
      </Accordion>
    </Stack>
  );
}
