import { Showcase, Switch, TextInput } from '../../../src';

/** The beak and the blink, to try. */
export const Details = () => (
  <Showcase
    size="lg"
    items={[
      {
        title: 'A corner that says it’s your turn',
        example: <TextInput label="Your name" autoComplete="off" />,
        text: 'Click into the field and one corner opens. The same corner marks a button, or a dialog asking you something.',
      },
      {
        title: 'An eye that blinks when you choose',
        example: <Switch label="Try me" />,
        align: 'center',
        text: 'Switches, radios and selects look the way they’re set. They only blink when you change them, and never if you’ve asked for less motion.',
      },
    ]}
  />
);
