# Backend Spec

## Requirement: Cloudflare-Native Backend
The backend SHALL be implemented using Cloudflare services as the primary platform.

#### Scenario: Serve application APIs
- GIVEN the application is deployed
- WHEN frontend clients call backend endpoints
- THEN the requests are handled through Cloudflare-hosted backend components

## Requirement: Asynchronous Generation Workflow
The backend SHALL process media generation through asynchronous tasks.

#### Scenario: Submit long-running generation request
- GIVEN a user starts image, video, or short-film generation
- WHEN the request requires long-running processing
- THEN the backend stores task state
- AND the user can retrieve progress and final outputs asynchronously

## Requirement: Media Storage
The backend SHALL store generated and uploaded media in persistent object storage.

#### Scenario: Save generated media
- GIVEN a generation task completes successfully
- WHEN the backend receives the resulting media output
- THEN the media is persisted in object storage
- AND metadata is recorded in the application database

## Requirement: External Model Provider Integration
The backend SHALL integrate with Volcengine/ByteDance model services for image, video, ASR, and TTS capabilities.

#### Scenario: Call external model provider
- GIVEN a user requests a supported AI capability
- WHEN the backend dispatches the request
- THEN the backend calls the corresponding provider API securely
- AND normalizes task state and outputs for the frontend
