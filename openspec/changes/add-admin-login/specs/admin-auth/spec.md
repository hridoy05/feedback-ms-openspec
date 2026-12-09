# Spec Delta

## Purpose

Provides the single admin with a password-based login, a persistent authenticated session, and logout, so the back office and its feedback-tracking features are reachable only after authentication.

## ADDED Requirements

### Requirement: Admin logs in with the configured password
The system SHALL authenticate the single admin by comparing a submitted password against a server-configured admin password, and SHALL grant a session only when they match.

#### Scenario: Correct password is accepted
- **WHEN** the admin submits the configured password on the login page
- **THEN** the system establishes an authenticated session and sends the admin to the admin area

#### Scenario: Incorrect password is rejected
- **WHEN** the admin submits a password that does not match the configured password
- **THEN** the system establishes no session and shows a generic error that does not reveal whether a password was close or which value is expected

#### Scenario: Missing password is rejected
- **WHEN** the login form is submitted with an empty password
- **THEN** the system establishes no session and shows an error asking for a password

### Requirement: Admin area requires an authenticated session
The system SHALL allow access to the admin area only when the request carries a valid session, and SHALL redirect requests without a valid session to the login page.

#### Scenario: Unauthenticated request to the admin area
- **WHEN** a visitor without a valid session requests the admin area
- **THEN** the system redirects them to the login page and shows no admin content

#### Scenario: Authenticated request to the admin area
- **WHEN** the admin with a valid session requests the admin area
- **THEN** the system serves the admin area to them

#### Scenario: Already-authenticated visit to login
- **WHEN** the admin with a valid session opens the login page
- **THEN** the system redirects them to the admin area instead of showing the login form

### Requirement: Session is a signed, expiring cookie
The system SHALL carry the authenticated session in a tamper-resistant cookie that is not readable by client-side scripts, and SHALL treat a missing, altered, or expired cookie as unauthenticated.

#### Scenario: Valid session cookie is honored
- **WHEN** a request includes a session cookie that verifies against the server secret and has not expired
- **THEN** the system treats the request as authenticated

#### Scenario: Tampered session cookie is rejected
- **WHEN** a request includes a session cookie whose value fails verification
- **THEN** the system treats the request as unauthenticated and requires login again

#### Scenario: Expired session cookie is rejected
- **WHEN** a request includes a session cookie that has passed its expiry
- **THEN** the system treats the request as unauthenticated and requires login again

### Requirement: Admin can log out
The system SHALL let the admin end their session, after which the admin area is no longer accessible until they log in again.

#### Scenario: Logout clears the session
- **WHEN** the admin triggers logout
- **THEN** the system clears the session cookie and treats the admin as logged out

#### Scenario: Admin area after logout
- **WHEN** the admin requests the admin area after logging out
- **THEN** the system redirects them to the login page
