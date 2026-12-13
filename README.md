# CargoFlow

**A bilingual multi-operator freight booking and coordination platform for Nepal.**
Final-year project, BSc (Hons) Computer Science, module 6CS007 Project and Professionalism.

> Status: planning. No application code has been written yet. Work is tracked on the Jira board (project key `CF`).

## What it does

Factories and business customers enter a shipment once (origin, destination, cargo type, weight, body type, pickup window), compare eligible trucks from several approved transport operators, request a booking, and follow it through assignment, dispatch, delivery evidence, invoice and payment.

Example: 15 tonnes of cement from Kathmandu to Hetauda in a closed truck. An 18 t and a 20 t closed truck are eligible and ranked; a 10 t truck is excluded for capacity and a 25 t flatbed for body type, and the reasons are shown.

## Roles

| Role | Main capabilities |
|---|---|
| Customer (factory) | Enter requirements, compare eligible vehicles with explanations, request bookings, follow own shipments, invoices and payments, view spending summaries |
| Transport operator | Maintain company, trucks, drivers, routes and availability; accept or reject requests; assign trucks and drivers; review milestones and evidence; own reports |
| Driver | View assigned trips, record milestones and exceptions, submit delivery evidence and received quantity, queue updates offline |
| Administrator | Approve operators, manage accounts and privileges, maintain verified fare references, review complaints and audit records, aggregate reports |

Every API call checks both the role and record ownership. Operator A can never reach Operator B's records by changing an ID.

## Technical contribution

**Explainable vehicle suitability matching combined with reliable booking coordination.**

1. **Eligibility (Stage 1):** exclude trucks from unapproved operators, inactive trucks, insufficient payload, incompatible body, unsupported routes and overlapping reservations. Search availability is provisional.
2. **Ranking (Stage 2):** capacity = cargo weight / usable payload; fare and duration use lower-is-better min-max normalisation (all equal gives 1); `S = Σ(w·s) / Σ(active w)` with initial weights 0.50 / 0.30 / 0.20. Missing comparable data drops the criterion and renormalises, and is shown as missing. Stable tie-break by vehicle ID. The score is a preference, not a probability.
3. **Assignment integrity:** half-open intervals `[start, end)`; booking, truck and driver rows locked in a fixed order inside one transaction, with ownership, eligibility and overlap rechecked before insert.
4. **Offline driver updates:** service worker + IndexedDB queue; events carry a UUID and expected version; the server is idempotent and keeps conflicts for review.
5. **Fares and payments:** versioned fare references, immutable booking fare snapshots, application invoices, Khalti sandbox with server-side lookup before settlement.

No trained AI model is used. Out of scope: chatbot, predictive matching, loyalty, return-load optimisation, live GPS hardware, production payment approval and tax filing.

## Stack

| Layer | Choice |
|---|---|
| Frontend | React, HTML, CSS, JavaScript; react-i18next (English/Nepali); service worker + IndexedDB for the driver PWA |
| Backend | PHP, Laravel (JSON API), Laravel Sanctum SPA cookie auth with CSRF, policies for ownership |
| Database | MySQL with InnoDB |
| Payments | Khalti sandbox (Web Checkout, server-side lookup) |
| Testing | PHPUnit, React Testing Library, Postman |
| Tooling | Git, GitHub Actions, Jira, Figma |

## Planned structure

```
cargoflow/
├── backend/                 # Laravel API
│   ├── app/
│   │   ├── Http/Controllers/    # thin controllers per role area
│   │   ├── Models/
│   │   ├── Policies/            # record-ownership rules
│   │   └── Services/
│   │       ├── Matching/        # EligibilityFilter, Ranker, Explanation
│   │       ├── Booking/         # AssignmentService, state machine
│   │       ├── Trips/           # TripSyncService (offline events)
│   │       ├── Billing/         # FareService, InvoiceService
│   │       └── Payments/        # KhaltiPaymentService, reconciliation
│   ├── database/migrations/
│   ├── database/seeders/        # synthetic demo data only
│   ├── lang/en, lang/ne
│   └── tests/{Unit,Feature}
├── frontend/                # React app
│   ├── src/portals/{customer,operator,driver,admin}
│   ├── src/i18n/{en,ne}.json
│   ├── src/offline/             # IndexedDB queue, sync client
│   └── src/sw.js                # service worker
├── docs/                    # diagrams, API contract, test plan, evaluation data
└── .github/workflows/       # CI
```

## Working conventions

- `main` is always demoable. Work on branches named after the Jira key, e.g. `CF-53-eligibility-filter`.
- Put the Jira key in commit messages (`CF-53 add payload rule`) so commits appear on the issue.
- Every rule in the matching and assignment services gets a unit or feature test before it is merged.
- Demo fares and seeded records are synthetic and are labelled as such.

## Author

Prashant Sigdel (2501410). Supervisor: Prajwol Chhetri. Reader: Bishal Khadka.
