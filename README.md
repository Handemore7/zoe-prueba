This is a [Next.js](https://nextjs.org) project for Zoe financial app.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Pages & Components
### Homepage
This page serves as the landing page for the Zoe financial app, providing an input to search for advisors based on the income.

### List Page
This page displays a list of financial advisors filtered by the income provided on the homepage. In the table you can set the advisors per page and navigate through pages.

### Detail Card Page
This page shows detailed information about a selected financial advisor, including options to edit or delete the advisor.

### Modal Edit Advisor
This component allows users to edit advisor information through a modal interface. It includes form fields for personal details, income, and contact information, along with validation and submission handling.

## Extra features (UX/UI)
- Responsive design for all pages and components.
- Search by income and name functionality on the List Page.
- Loading, error and success states for data fetching and form submissions.
- Confirmation after deleting, editing or creating an advisor.
- Loading spinner while fetching data on the List Page.
- Option to set how many advisors to show per page on the List Page.
- In homepage, the user can use the Enter key to submit the income form.
- In Modal, the user can use the ESC key to close the modal.

## Test Cases for Modal Edit Advisor Component (logic)

**TC-001: Open Edit Modal**
- Action: Click "Edit Advisor" button
- Expected: Modal opens with pre-populated data
- Verify: All fields display correct existing values

**TC-002: Edit Name Fields**
- Action: Modify First Name and Last Name inputs
- Expected: Full name updates correctly
- Verify: Both names concatenate properly with space

**TC-003: Edit Income**
- Action: Change income value
- Expected: Accepts only numeric input
- Verify: Proper number format maintained

**TC-004: Email Validation**
- Action: Enter invalid email format
- Expected: HTML5 validation prevents submission
- Verify: Error message displays

**TC-005: Required Fields**
- Action: Clear required field and attempt save
- Expected: Form submission blocked
- Verify: Validation message appears

**TC-006: Successful Save**
- Action: Edit data and click "Save Changes"
- Expected: PUT request succeeds, modal closes, data updates
- Verify: UI reflects changes immediately

**TC-007: Cancel Edit**
- Action: Edit data and click "Go Back"
- Expected: Modal closes without saving
- Verify: Original data remains unchanged

**TC-008: Loading State**
- Action: Click "Save Changes"
- Expected: Button shows "Saving...", fields disabled
- Verify: No interaction possible during save

**TC-009: ID Field Immutable**
- Action: Attempt to edit ID field
- Expected: Field is disabled in edit mode
- Verify: ID value cannot be modified

**TC-010: Close via Overlay**
- Action: Click outside modal area
- Expected: Modal closes
- Verify: Unsaved changes are discarded