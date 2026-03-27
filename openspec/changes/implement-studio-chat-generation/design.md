# Design: implement-studio-chat-generation

## Overview

The studio workspace is the product's main operating surface. It should unify chat, task state, preview media, and quick access to generated assets.

## Functional Areas

- Conversational prompt input
- Preview canvas
- Generation task submission and tracking
- Quick assets panel
- Speech controls

## Backend Flow

- User action enters chat
- Backend normalizes action type
- External provider task is created
- Async state is tracked and pushed back to UI

## Risks

- Combining multiple generation types into one UX can become confusing if action states are not explicit
