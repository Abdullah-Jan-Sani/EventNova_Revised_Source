# System architecture and API reference

## Context and data flow

```mermaid
flowchart LR
  C[Customer] --> R[React / Axios]
  O[Organizer] --> R
  A[Administrator] --> R
  R -->|REST / JWT| E[Express API]
  R <-->|Socket.IO| E
  E -->|Mongoose / transactions| M[(MongoDB replica set)]
  E --> Q[QR encoder]
  R --> P[PDF and camera scanner]
```

```mermaid
erDiagram
  USER ||--o{ EVENT : organizes
  USER ||--o{ BOOKING : places
  VENUE ||--o{ EVENT : configures
  EVENT ||--o{ SEAT : inventories
  EVENT ||--o{ BOOKING : receives
  BOOKING ||--|{ EMBEDDED_TICKET : contains
  USER ||--o{ NOTICE : receives
  USER ||--o{ RESET_TOKEN : requests
  USER ||--o{ PAYMENT_ATTEMPT : initiates
  EVENT ||--o{ PAYMENT_ATTEMPT : associated
  USER ||--o{ DISCOUNT : manages
```

Venue and category labels are copied into events so later edits do not invalidate historical records. Event seat identity is unique within event. Booking stores immutable ticket identifiers and snapshots; cancellation changes booking status. Seat state changes and booking creation share a replica-set transaction. Event writes coordinate booking and cancellation. QR checking uses a conditional atomic update of the matching unused embedded ticket.

## Booking workflow

```mermaid
flowchart TD
  A[Explore event] --> B[Select seat]
  B --> C{Atomic hold succeeds?}
  C -- No --> B
  C -- Yes --> D[Five minute reservation]
  D --> E[Server price quote]
  E --> F[Simulated payment]
  F -- Failed --> D
  F -- Success --> G[Transaction: verify holds, create booking and tickets, mark seats booked]
  D -- Expired --> B
  G --> H[QR / PDF]
  H --> I[Authorized event check-in]
```

## API reference

Base `/api`. Protected routes require `Authorization: Bearer TOKEN`. Errors are generally `{error: message}`; status 401 unauthenticated, 403 unauthorized, 404 not found, 409 conflict, 402 simulated payment unsuccessful. Responses are JSON. No endpoint accepts real payment credentials.

| Method and path | Access | Purpose / inputs |
|---|---|---|
| GET /health | Public | Local API/database health |
| POST /auth/register | Public | name, email, password, role (customer/organizer) |
| POST /auth/login | Public | email, password; returns user and token |
| POST /auth/forgot | Public | email; local delivery token logged only when enabled |
| POST /auth/reset | Public | token, password |
| GET/PATCH /me | Signed in | profile / name update |
| POST /me/password | Signed in | current, password |
| PATCH /me/avatar | Signed in | image data URL |
| GET /events | Public | search, category, city, venue, from, to, maxPrice, sort, available, page |
| GET /events/:id | Public | Approved event |
| GET /events/:id/availability | Public | Available seat count |
| GET /events/:id/seats | Signed in | Event-specific seat states and own hold |
| POST/DELETE /seats/:id/hold | Customer / signed-in owner | Hold/release seat |
| POST /bookings/quote | Customer | event, seats array, optional discount |
| POST /bookings | Customer | event, seats, key, attendee, method, outcome, optional discount |
| GET /bookings | Signed in | Role-scoped bookings |
| POST /bookings/:id/cancel | Customer owner/admin | Eligible cancellation |
| GET /tickets/:code/qr | Ticket owner | QR data URL |
| POST /checkin | Organizer/admin | event and code; atomic check-in |
| GET /checkins | Organizer/admin | Role-scoped history |
| GET /payments | Signed in | Role-scoped payment history |
| POST /payments/:id/settle | Organizer/admin | Record simulated venue payment |
| GET /manage/events | Organizer/admin | Owned or all events |
| POST /manage/events | Organizer/admin | title, category, city, venue, date, sections [{name,rows,columns,price}], optional description/schedule/rules/accessibility/cancellationHours/payAtVenue/image |
| PATCH/DELETE /manage/events/:id | Organizer/admin | Edit/reschedule, admin approval, or cancellation |
| GET /manage/events/:id/seats | Organizer/admin | Seat configuration |
| PATCH /manage/seats/:id | Organizer/admin | state available/unavailable, accessible boolean |
| GET /categories | Public | Active categories |
| GET/POST /manage/categories | Admin | list/create name |
| PATCH/DELETE /manage/categories/:id | Admin | update/archive |
| GET/POST /manage/venues | Organizer/admin | list/create name, city, sections |
| PATCH/DELETE /manage/venues/:id | Organizer/admin | update/archive |
| GET/POST /manage/discounts | Organizer/admin | list/create code, percent |
| PATCH/DELETE /manage/discounts/:id | Organizer/admin | update/deactivate |
| GET /favorites | Signed in | Saved events |
| POST /favorites/:event | Customer | Toggle favorite |
| GET /recommendations | Signed in | Recommended upcoming events |
| GET /notices | Signed in | Personal notifications |
| PATCH /notices | Signed in | Mark all read |
| PATCH/DELETE /notices/:id | Owner | Read/delete notification |
| GET /users | Admin | User list |
| PATCH /users/:id | Admin | active boolean, cannot suspend admin |
| GET /analytics | Organizer/admin | from, to, event, category, organizer (admin only) |
| GET /audit | Admin | Recent audit actions |
| POST /newsletter | Public | email |
| POST /contact | Public | name, email, message |
| GET /contacts | Admin | Contact records |

Socket.IO uses handshake auth `{token}`. Seat change emits event ID only; notification refresh emits to the user's room. REST API is authoritative.
