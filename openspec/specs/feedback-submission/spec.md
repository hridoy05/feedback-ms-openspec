# feedback-submission Specification

## Purpose

Lets an anonymous visitor submit feedback — a title, a body, and a type — while silently blocking basic bots, so the admin has items to review.

## Requirements

### Requirement: Visitor can submit feedback
The public feedback form SHALL collect a `title`, a `body`, and a `type` of `bug`, `idea`, or `other`, and SHALL accept submissions without any visitor account or login.

#### Scenario: Visitor submits valid feedback
- **WHEN** an anonymous visitor submits a non-empty title, a non-empty body, and a type of `bug`, `idea`, or `other`
- **THEN** the system stores the feedback as a new item and shows the visitor a success confirmation

#### Scenario: Form exposes the agreed fields
- **WHEN** a visitor opens the public feedback form
- **THEN** the form offers a title input, a body input, and a type choice limited to `bug`, `idea`, and `other`

### Requirement: Validation rejects unusable feedback
The system SHALL validate submissions on the server and SHALL NOT store a submission that is missing a title, is missing a body, or has a type outside `bug`, `idea`, and `other`.

#### Scenario: Missing required fields
- **WHEN** a visitor submits with an empty title or an empty body
- **THEN** the system stores nothing and shows the visitor an error explaining the submission was not accepted

#### Scenario: Unsupported type
- **WHEN** a submitted type is not `bug`, `idea`, or `other`
- **THEN** the system rejects the submission and stores nothing

### Requirement: Honeypot silently blocks basic bots
The public form SHALL include a honeypot field that real visitors leave empty, and the system SHALL check it on the server and silently reject any submission that fills it, without revealing the rejection.

#### Scenario: Bot fills the honeypot
- **WHEN** a submission arrives with a non-empty honeypot value
- **THEN** the system stores nothing and presents the same success confirmation a valid submission receives, so the bot cannot tell it was blocked

#### Scenario: Real visitor leaves the honeypot empty
- **WHEN** a submission arrives with the honeypot empty and valid fields
- **THEN** the system stores the feedback normally

### Requirement: Accepted feedback starts in the new state
Stored feedback SHALL have status `new`, an empty internal note, and a creation timestamp.

#### Scenario: New item defaults
- **WHEN** a valid submission is stored
- **THEN** the item has status `new`, no internal note content, and the time it was submitted recorded as its creation timestamp

### Requirement: Visitors receive a success confirmation only
After a successful submission, the system SHALL show a success confirmation and SHALL NOT offer the visitor any return view, status tracking, or account access.

#### Scenario: Confirmation after success
- **WHEN** a valid submission is stored
- **THEN** the visitor sees a success message and no link or view to track the submitted feedback
