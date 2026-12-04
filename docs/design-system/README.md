# Design System

Initial design-system documentation. Visual design decisions have not been made yet; anything undecided is marked **TBD**.

## Color Palette

**TBD** — no colors agreed.

## Typography

**TBD** — no typefaces, sizes, or weights agreed.

## Spacing and Layout Principles

**TBD** — no spacing scale or layout rules agreed.

## Responsive Breakpoints

**TBD** — no breakpoints or target viewports agreed.

## Component Guidelines

**TBD** — styling, states, and component APIs are not designed yet.

Known UI surfaces implied by the agreed scope (visual treatment still TBD):

- visitor feedback form (title, body, type, honeypot, submit, success confirmation)
- admin login
- admin inbox list (title, type, status, date; newest first)
- admin feedback detail (body, type, status, timestamp, internal note, status controls, delete)

## Accessibility and Interaction Conventions

**TBD** — accessibility and visual interaction standards are not decided.

Agreed behavioral facts to preserve (not visual design):

- Status is one-way: `new -> in progress -> done | declined`; no reopen.
- The honeypot is invisible to real users and blocks basic bots.
- Visitors see a success confirmation after submitting and have no return view.
- The admin back office is reachable only after login.
