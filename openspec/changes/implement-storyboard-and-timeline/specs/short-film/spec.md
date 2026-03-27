# Delta for Storyboard and Timeline

## ADDED Requirements

### Requirement: Storyboard Workspace
The system SHALL provide a dedicated workspace for editing storyboard text and generating shot-level references.

#### Scenario: Edit storyboard and generate shot references
- GIVEN a project is in short-film mode
- WHEN the user opens the storyboard workspace
- THEN the user can edit shot descriptions and trigger shot asset generation

### Requirement: Timeline Workspace
The system SHALL provide a timeline workspace for assembling shot videos and tuning output audio.

#### Scenario: Assemble final video from shots
- GIVEN a project has shot videos available
- WHEN the user opens the timeline workspace
- THEN the user can review ordered clips and assemble a final output
