# VELORA — UX Architecture

Version: 1.0
Studio: THURFORM
Project: 001
Status: Proposed

## Product Vision

Create an immersive luxury hospitality experience
combining architectural editorial design,
cinematic photography and functional reservation
management.

## User Types

- Prospective guests
- Returning visitors
- Resort administrators

## Public Website

| Page | Route |
|---|---|
| Homepage | / |
| Stay Collection | /stay |
| Coastal Room | /stay/coastal-room |
| Horizon Suite | /stay/horizon-suite |
| Serenity Villa | /stay/serenity-villa |
| Dining | /dining |
| Experiences | /experiences |
| Gallery | /gallery |
| About | /about |
| Contact | /contact |
| Reservations | /reserve |
| Confirmation | /reserve/confirmation |
| Privacy Policy | /privacy |
| Terms and Conditions | /terms |

## Homepage Experience

1. Cinematic Hero
2. The Coastal Sanctuary
3. Stay Collection
4. Mediterranean Dining
5. Experiences
6. Visual Journal
7. Reservation Invitation
8. Footer

## Navigation

Desktop:

- Centered brand identity
- Horizontal primary navigation
- Persistent reservation action
- Transparent-to-solid transition

Mobile:

- Compact navigation
- Full-screen menu
- Accessible keyboard interactions
- Visible reservation action

## Reservation Journey

1. Discover the resort
2. Select accommodation
3. Select arrival and departure dates
4. Specify number of guests
5. Enter contact details
6. Review the reservation request
7. Submit the request
8. Receive request confirmation
9. Administrator reviews the request

Submitting a request does not constitute
a confirmed reservation.

## Administration Platform

- Dashboard overview
- Reservation management
- Accommodation management
- Availability calendar
- Pricing management
- Content management
- Media library
- Guest inquiries
- Settings

All administrative functionality must be protected
by server-side authentication and authorization.

## Interaction Principles

- Clear visual hierarchy
- Consistent navigation
- Responsive design
- Meaningful motion
- Keyboard accessibility
- Reduced motion support
- Loading and feedback states
- Clear error messages
- No scroll-jacking
- No unnecessary visual complexity

## Initial Scope

- Request-based reservation system
- Database-driven accommodation catalogue
- Protected administration platform
- Interactive photography gallery
- Multilingual architecture
- No online payments in version 1

## Concept Project Transparency

VELORA is a fictional hospitality concept.

Photography is AI-generated.
Public demonstrations must not imply that the
property is an operating resort or accept real
payments.

Use demonstration data for public testing.

## Configuration

- src/config/site.ts
- src/config/navigation.ts
- src/config/images.ts

## Next Milestone

Homepage High-Fidelity Design.