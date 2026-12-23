# Skills

Skills are jobs [Claude Code](https://claude.com/claude-code) already knows how to do in Parley. Open
your copy of Parley in Claude Code, then type the command, or ask in your own words.

| When you want to…                                              | Type this                        |
| -------------------------------------------------------------- | -------------------------------- |
| Build a component, or review and refresh one                   | `/parley-component <Name>`       |
| Copy token changes between Figma and code, or check they match | `/parley-figma-sync`                    |
| Find out whether a component is ready to use                   | `/parley-component-eval <Name>`  |

Can't remember the name? Type `/parley` in Claude Code to see them all.

## Build or refresh a component

`/parley-component Button`

Takes one component through the same steps each time: check it against outside guidance and the rest of
Parley, agree what to change, build it, update Figma, and record why.

- **Or ask:** "Can we review Button?" or "Let's add a Tooltip."
- **You need:** Claude connected to Figma, with edit access to the file. Without it, the code can still be
  done, and you get a list of what's left for Figma.
- **What it changes:** the component's code, guidance and Figma page, after you agree the list of
  changes. It doesn't commit anything until you ask.
- **Afterwards:** evaluate the component in a new session, so Claude isn't marking its own work.

## Sync Figma and code

`/parley-figma-sync`

Compares the variables in Parley's Figma file with the tokens in the code, and lists what changed on
each side. It copies only the changes you choose, in either direction.

- **Or ask:** "I changed some colours in Figma. Can you bring them into the code?"
- **You need:** Claude connected to Figma, with edit access to the file.
- **What it changes:** the token files or the Figma variables, after you agree. It doesn't copy
  changes to the component drawings.

## Evaluate a component

`/parley-component-eval Button`

Checks one component against the same list of questions each time: accessibility, contrast, keyboard,
Figma, guidance, and whether it fits Parley's design. You get a score, the evidence, and a verdict:

- **Pass:** it meets the bar.
- **Fail:** something has to be fixed first. The report says what, and whether it's in Figma or code.
- **Review:** something important couldn't be settled, so a person needs to look.

Good to know:

- **Or ask:** "Is Alert ready to ship?"
- **You need:** Parley's Figma file open, with the Figma Console plugin running. To check only the
  code, say "code only".
- **What it changes:** nothing. Fixing what it finds is a separate step.
- **Use a new session** if Claude has just built or changed the component, so it isn't marking its
  own work.

## Commands without Claude

Run these in a terminal, in Parley's folder.

| When you want to…                                     | Run                               |
| ----------------------------------------------------- | --------------------------------- |
| See every component and its guidance                  | `npm run storybook`               |
| Try components together on a page                     | `npm run playground`              |
| See which token changes Figma doesn't have yet        | `npm run figma:sync -- status`    |
| See the contrast of every colour pairing              | `npm run tokens:report`           |
| Check that every component has all its parts          | `npm run parity`                  |
| Run the accessibility, behaviour and keyboard tests   | `npm test`                        |
