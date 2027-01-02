# VoiceOver checklist

The automated tests check names, roles and key presses. They can't tell you whether what a screen
reader says makes sense, so this is a check by ear. You don't need to have used a screen reader.

It's a basic check. Only someone who relies on a screen reader can say whether Parley is pleasant
to use with one.

## Set up

1. Run `npm run storybook` and open `localhost:6006` in **Safari**, which VoiceOver works best with.
2. In Safari's settings, under Advanced, turn on "Press Tab to highlight each item on a webpage".
3. Open the story, then use the toolbar button that opens it on its own. Otherwise you'll hear
   Storybook's menus too.
4. Turn VoiceOver on: hold **Command** and press **Touch ID** three times, or press **Cmd + F5**. Do
   the same to turn it off. It's also in System Settings > Accessibility > VoiceOver.

VoiceOver says a lot, including hints you can ignore. Press **Control** to hush it, and read the box
at the bottom of the screen if that's easier than listening.

## What to listen for

Each time you land on something, you should be able to tell:

1. **What it's called**, such as "Keep key"
2. **What it is**, such as "button"
3. **What state it's in**, if it has one, such as "ticked" or "selected"

The order and exact words vary between versions and don't matter. It's a problem if one is missing
or wrong.

## Short check

About 5 minutes. Do it when a component changes how it behaves.

| Story                                   | Do this                                             | It passes if                                                                        |
| --------------------------------------- | --------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Button: Confirming a destructive action | Tab to "Delete key", press Enter, then press Escape | You hear the question and "Keep key", then "Delete key" again after Escape          |
| Select: With a hint and an error        | Tab to it and wait a few seconds                    | You hear the label, the hint and the error                                          |
| Tabs: Default                           | Tab in, then press Right Arrow                      | You hear the new tab's name and that it's selected                                  |

If the component that changed isn't here, do its rows from the full check as well.

## Full check

About 20 minutes. Do it before a release, and add a row when a component is added. VO means
**Control + Option** held together.

| Story                                  | Do this                                                  | You should hear                                                                       |
| -------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Button: Confirming a destructive action | Tab to "Delete key" and press Enter                      | The dialog's title, then "Keep key, button". Not "Delete key"                         |
|                                        | VO + Left Arrow and Right Arrow around the dialog        | The message, both buttons and "Close". Nothing from the page behind                   |
|                                        | Press Escape                                             | "Delete key, button": you're back where you started                                   |
| Button: Press to load                  | Tab to it and press Enter                                | "Saving", once. Focus stays on "Save and continue"                                    |
| Dialog: Default                        | Open it                                                  | The title and the message, then "Keep draft, button"                                  |
| Dialog: With a form                    | Open it                                                  | The title, then the "File name" field and what's in it                                |
|                                        | Tab to "Folder", press Enter, then choose                | The folders as you reach them, then the field with your choice                        |
| Dialog: Saving                         | Press "Publish report", then wait                        | "Publishing…", then the error, once                                                   |
| Dialog: Long content                   | Press Tab, then Down Arrow                               | "Terms of use, group", then the text scrolls                                          |
| Select: Default                        | Tab to it                                                | The label, the placeholder, and that it opens a list                                  |
|                                        | Press Down Arrow, then move through the options          | Each option as you reach it                                                           |
|                                        | Press Enter                                              | The field again, with the option you chose                                            |
| Select: With a second line             | Press Down Arrow, then move through the options          | Each option, then its second line. Nothing for the icons                              |
| Combobox: Default                      | Tab to it and type "uni"                                 | The label, then how many countries were found, and the first match                    |
|                                        | Press Down Arrow, then Enter                             | Each option as you reach it, then the one you chose                                   |
| Select: With a hint and an error       | Tab to it and wait                                       | The label, then the hint and the error                                                |
| TextInput: With an error           | Tab to it and wait                                       | The label, that it's invalid, then the hint and the error                             |
| TextInput: Checking an answer          | Type "jo@", then press Tab                               | "Continue, button", then the error, once                                              |
| TextInput: Search                      | Type something, then press Escape                        | The label and that it's a search field. Nothing for the icon                          |
| TextInput: Password                    | Tab to the button and press Space                        | "Show password", and that it's pressed. Never the password itself                     |
| Textarea: With a character limit       | Tab to it, type until few are left, then stop            | The limit when you arrive. After a pause, how many are left, once                     |
| RadioGroup: Default                    | Tab in, then press Down Arrow                            | The question, then each option, whether it's chosen, and its place in the set         |
| RadioGroup: Checking on submit         | Tab to "Continue" and press Space                        | The question, the first option, that it's invalid, then the error                     |
| Checkbox: Group                        | Tab through it                                           | The question, the hint, then each option and whether it's ticked                      |
| Checkbox: Checking on submit           | Tab to "Create account" and press Space                  | The checkbox, that it's invalid, then the error                                       |
| Checkbox: Select all                   | Tab to "Select all documents" and press Space twice      | That it's mixed, then ticked, then not ticked                                         |
| Switch: Default                        | Tab to it and press Space                                | "Switch", and on or off each time it changes                                          |
| Switch: When a change can’t be saved   | Tab to it, press Space, then wait                        | That it's on, then the error, once                                                    |
| Accordion: With descriptions and details | Tab to a row and press Space                             | Its title, description and details, and that it's closed, then open                   |
| Accordion: With a button to open them all | Tab to "Open all" and press Space                        | That the button is now expanded, or its new name, "Close all"                         |
| Table: With links and buttons             | Move to the table, then across and down its cells        | Its caption and size, and the heading of each column and row                          |
| Table: In a narrow space                  | Tab to it, then press Right Arrow                        | The caption, and that the table scrolls                                               |
| Stat: As links | Move to the group, then Tab through it | Its name and how many figures, then each figure and label as one link, with no picture |
| Tabs: Default                          | Tab in, then press Right Arrow                           | Each tab's name, that it's selected, and its place in the set                         |
|                                        | Press Tab                                                | The panel that belongs to that tab                                                    |
| Tabs: With counts                      | Tab in, then press Right Arrow                           | Each tab's name, then its count                                                       |
| AiLabel: With a link                   | Tab to it and press Space                                | "AI: how this was made", and that it's open                                            |
|                                        | Press Tab, then Escape                                   | The link, then the button again, and that it's closed                                 |
| AiLabel: Only a mark                   | Read past it                                             | "AI", and nothing about a button                                                      |
| PromptField: Default                   | Tab to it, type a question, then Tab                     | The label, the hint that AI answers, then "Send question"                             |
| PromptField: Error                     | Tab to it                                                | The label, that it's invalid, the hint, then the error                                |
| PromptField: Working                   | Tab to the button                                        | "Stop writing", and nothing about the moving edge                                     |
| AiAnswer: Default                      | Move by heading, then read on                            | "Answer", the button "AI: about this answer", the answer, then the reminder           |
| AiAnswer: With PromptField             | Send the question and wait                               | "AI is writing an answer…", then "Answer ready." once, and not every word              |
| AiAnswer: Failed                       | Read through it                                          | What was written, that something went wrong, then the reminder                        |
| Link: External                         | Tab to it                                                | The link text, then "opens in new tab"                                                |
| Link: Current page                     | Tab through the links                                    | Each link, and that Billing is the current page                                       |

For every story, ask:

- Could you tell what it is, what it's called and what state it's in, without looking?
- Was anything read twice, or read when it should have been silent, such as an icon?
- Did you always know where you were after something opened or closed?

## Record it

Add a row each time, and open an issue for anything that failed.

| Date | macOS | Checked by | Result |
| ---- | ----- | ---------- | ------ |
| 2026-12-12 | macOS 27.2.1 | John | Short check: no problems noticed |
