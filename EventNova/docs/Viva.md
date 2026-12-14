# Viva preparation

**What is EventNova?** A role-based event discovery, booking and ticket verification platform that reduces manual ticket allocation and duplicate entries.

**Why React?** Reusable components, declarative state and dynamic updates without full-page reloads.

**What are JSX, props and state?** JSX describes the UI, props pass inputs to components, and state stores changing component data.

**What are hooks?** Functions such as useState, useEffect and useContext for state, side effects and shared context.

**Why AJAX/Axios?** The client sends HTTP requests asynchronously; seat availability and search results update without a page reload.

**What is REST?** An HTTP API convention using resources and methods such as GET, POST, PATCH and DELETE.

**Why Express?** It handles routes, middleware, HTTP validation and responses on Node.js.

**Why MongoDB and Mongoose?** MongoDB stores document data; Mongoose provides schemas, indexes and query methods.

**Why a replica set?** Multi-document transactions require it, allowing related booking and seat updates to commit or roll back together.

**How does seat locking work?** A server-side conditional atomic update changes an available/expired seat to held, with customer ID and five-minute expiry. Checkout validates the hold again in a transaction. Socket.IO broadcasts availability changes.

**What prevents double booking?** Conditional updates, a unique event/seat index and transactional checkout. These must also be tested with simultaneous requests.

**What is idempotency?** A client booking key is unique for each customer's checkout; repeated confirmation returns the existing booking rather than issuing additional tickets.

**What is JWT?** A signed expiring authentication token. API middleware validates signature, expiry, user state and password-change token version.

**What is password hashing?** bcrypt transforms passwords using a salted computationally expensive hash; the original password is not stored.

**What is RBAC?** Role-based access control. Staff functions require organizer/admin roles, and organizers must own the event they manage.

**How does QR verification work?** Each ticket has an unpredictable identifier encoded in a QR image. The server checks ownership, event, booking status, payment and unused state, then atomically marks it checked in.

**How are analytics calculated?** From stored events, bookings, tickets, users and payment states, not manually fabricated chart totals.

**What is CRUD?** Create, read, update and delete/archive records.

**How does theme switching work?** A global theme state changes CSS variables and persists the user's preference in localStorage.

**What does Git do?** Tracks code versions; GitHub hosts the remote repository. Secrets and dependencies are ignored.

**Are payments real?** No; methods and transaction statuses are simulated to demonstrate the checkout flow without real financial credentials.

**What are the limitations?** See Verification.md. Dependency-based build, browser and database tests require local execution. Production email, full WebGL and some expanded modules are not implemented.

## Demo sequence

Start app, switch dark/light, sign in as customer, browse event, hold seats, show second browser contention, review quote, simulate payment, download QR PDF, switch organizer and check in, try scanning twice, switch administrator, approve a new event and show analytics. Demonstrate cancellation on a different unused booking.
