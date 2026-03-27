# Frontend Spec

## Requirement: Prototype-Driven UI Implementation
The frontend SHALL implement pages based on the `proto/` directory and preserve the established visual language.

#### Scenario: Build a page from prototype reference
- GIVEN a prototype page contains `code.html` and `screen.png`
- WHEN the corresponding product page is implemented
- THEN the rendered UI matches the prototype layout, hierarchy, and styling intent

## Requirement: Neon Observatory Design Language
The frontend SHALL follow the design principles defined in `proto/stitch/aetheric_graphite/DESIGN.md`.

#### Scenario: Style a new UI component
- GIVEN a new component is added to the application
- WHEN the component is styled
- THEN it uses the dark layered aesthetic, typography, spacing, and tonal depth conventions from the design system

## Requirement: Conversational Creation UX
The frontend SHALL provide a conversation-first UX for generation and refinement actions.

#### Scenario: Refine generation inside chat
- GIVEN a user receives a generated result in chat
- WHEN the user asks for a variation, adjustment, or retry
- THEN the refinement action is initiated from the same conversational context without forcing a page switch

## Requirement: Visual Verification
The frontend SHALL support screenshot-based verification against prototypes during development.

#### Scenario: Validate page against prototype
- GIVEN a page implementation is ready for verification
- WHEN a browser screenshot is captured
- THEN the implementation can be compared against the prototype reference to identify visual differences
