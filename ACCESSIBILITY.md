# Accessibility

NitroUI is a React component library intended to help people build interfaces. Those interfaces should be usable by as many people as possible, and people with disabilities should be able to use and contribute to NitroUI. This statement explains what we prioritize, what contributors can do, and how to report an accessibility barrier.

## Priorities

We aim to make components understandable and operable with different ways of interacting with an interface. We prioritize:

- Keyboard access, visible focus, and predictable interaction.
- Clear names, labels, and state information for screen readers and other assistive technology.
- Readable content, sufficient visual distinction, and layouts that work at different sizes and zoom levels.
- Respect for user preferences, including reduced motion where components animate.

These are goals, not a claim that NitroUI conforms to a particular accessibility standard. We have not documented a complete accessibility evaluation.

## Contributor expectations

When changing a user-facing component, contributors should consider how it works with a keyboard, whether its purpose and state are clear without relying only on appearance, and whether text remains usable at different sizes and zoom levels. Test the changed behavior manually where practical and add or update automated tests for behavior the project can verify.

Include relevant accessibility behavior in component documentation. For user-facing changes, pull requests should describe what was checked and any known limitations. The project’s CI runs linting, formatting, type checks, unit tests, and a build; it does not currently run a dedicated accessibility scanner or browser and assistive-technology test suite.

## Reporting accessibility issues

Report a barrier using the [accessibility issue form](https://github.com/NitroUI/NitroUI/issues/new?template=accessibility_report.md). If the form does not work for you, open an issue in the [NitroUI issue tracker](https://github.com/NitroUI/NitroUI/issues) and describe the accessibility barrier.

Helpful details include the component or page, the task you were trying to complete, what happened and what you expected, steps to reproduce the issue, and—if known—the browser and version, operating system and version, and assistive technology. Screenshots or recordings are optional. You do not need to disclose a disability or explain why you use assistive technology. Avoid posting private or sensitive information in a public issue.

### Severity

You do not need to assign a severity. Maintainers will consider how much the barrier affects the task:

- **Task blocked:** A user cannot complete an important task and there is no practical alternative.
- **Task difficult:** A user can complete the task, but only with significant extra effort or an unreliable workaround.
- **Limited impact:** A part of the experience is inconvenient or unclear, but the main task remains available.

These descriptions help with triage; they are not response-time guarantees.

### How we respond

Project maintainers review reports through the issue tracker, ask follow-up questions when needed, and share status updates there as work progresses. We will consider the impact when prioritizing work, but we cannot promise a fixed acknowledgement or resolution time. When a change is ready, reporters are welcome to verify whether it addresses their experience.

## Ownership and maintenance

NitroUI repository maintainers are responsible for reviewing accessibility reports, considering accessibility during component changes, and keeping this statement current. There is no separately designated accessibility team. Maintainers should review this statement as project practices change and pass these responsibilities to future repository maintainers.

## Supported environments

NitroUI is a React component library; the browser, device, and assistive-technology experience also depends on the application that uses it. The package lists React 16.8 and newer in its peer dependencies, but the project does not currently publish a tested browser, operating-system, or assistive-technology support matrix. We have not documented systematic testing across combinations of browsers and assistive technologies. We aim to support keyboard, pointer, and touch interaction where appropriate, but this is not a claim that every component has been evaluated with each input method.

## Known limitations

The project has not completed or published a systematic accessibility evaluation, and it does not maintain a verified list of known barriers. This means barriers may remain undiscovered. If you encounter one, please report it using the process above so maintainers can investigate and track it.

## Feedback and improvements

Suggestions for improving this statement or the project’s accessibility practices are welcome in the [NitroUI issue tracker](https://github.com/NitroUI/NitroUI/issues). For a barrier affecting use of the library, use the [accessibility issue form](https://github.com/NitroUI/NitroUI/issues/new?template=accessibility_report.md) so maintainers can triage it directly.
