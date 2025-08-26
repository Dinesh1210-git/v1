# Detailed Grant Form Implementation

## Overview

The application now includes a comprehensive detailed grant form system that stores extensive information about grant leads in a separate CSV file (`detailed-grant-forms.csv`). This form replaces the basic grant form with a much more detailed structure.

## New Form Structure

### 1. Founder Information
- **Number of Founders**: Dynamic count (1-10)
- **Founder Details** (repeatable for each founder):
  - Name
  - Gender (Mr, Mrs, Ms)
  - Age

### 2. Services & Assignment
- **Services Sought**: Grant, Equity, Debt, Other
- **Source of Lead**: LinkedIn, WhatsApp, Email, Staff, Website, Referral, Other
- **Assigned To**: Shiva, Keshav, Swetha

### 3. Remarks
- Initial Remarks (text area)
- Additional Information (text area)

### 4. Company Details
- Brand Name
- Stage (Idea, Prototype, Pilot, Early Revenue, Growth)
- Website
- Company Type (Proprietor, Partnership, LLP, Pvt Ltd, Idea Stage)
- Date of Incorporation
- CEO LinkedIn
- Company LinkedIn

### 5. Sector & Classification
- **Startup Sector**: 7 main categories
- **Startup Subsector**: 40+ detailed categories
- Startup ID

### 6. Registrations & Compliance
- MSME Registered (with Udyam Number)
- DPIIT Registered (with Startup ID Number)
- Trademark Registered
- Women Entrepreneur

### 7. Address
- Address Line 1 & 2
- City, State, Pincode

### 8. Business Details
- Idea One-liner
- Revenue Last Year
- Current MRR (dropdown ranges)
- Employees Count (dropdown ranges)
- Incubator Affiliation Name

### 9. Funding Requirements
- Funding Requirement
- Use of Funds (multi-select)
- Other Use of Funds (if "Other" selected)

### 10. Previously Raised Funds
- Has Previously Raised Funds? (checkbox)
- Type of Fund Raised (Grant/Equity/Debt)
- Amount Raised
- Additional details based on fund type

## Technical Implementation

### Backend Changes

1. **New Schema**: `detailedGrantFormSchema` in `shared/schema.ts`
2. **Storage Methods**: Added to `SupabaseStorage` class:
   - `getDetailedGrantForm(leadId)`
   - `createDetailedGrantForm(formData)`
   - `updateDetailedGrantForm(leadId, formData)`
   - `deleteDetailedGrantForm(leadId)`
   - `getAllDetailedGrantForms()`

3. **API Routes**: New endpoints in `server/routes.ts`:
   - `GET /api/leads/:leadId/detailed-grant-form`
   - `POST /api/leads/:leadId/detailed-grant-form`
   - `PUT /api/leads/:leadId/detailed-grant-form`
   - `DELETE /api/leads/:leadId/detailed-grant-form`

4. **Updated Grant Questions**: Completely redesigned form structure in the grant questions endpoint

### Data Storage

- **CSV File**: `detailed-grant-forms.csv` in Supabase Storage
- **Complex Fields**: Arrays (founders, useOfFunds) are stored as JSON strings
- **Boolean Fields**: Stored as "true"/"false" strings
- **Number Fields**: Properly parsed from CSV

### Form Features

1. **Dynamic Fields**: Founder information repeats based on founder count
2. **Conditional Fields**: Show/hide fields based on selections
3. **Multi-select**: Use of Funds allows multiple selections
4. **Validation**: Comprehensive validation using Zod schema
5. **Auto-assignment**: Updates lead's assignedToUserId based on form data

## Usage

### For Grant Leads

1. When viewing a grant lead, the system will now show the detailed form
2. All form data is stored separately from the basic lead information
3. The form includes comprehensive validation and conditional field display
4. Data is automatically saved to Supabase Storage

### API Integration

```javascript
// Get detailed form data
const response = await fetch(`/api/leads/${leadId}/detailed-grant-form`);
const { formData } = await response.json();

// Save detailed form data
const saveResponse = await fetch(`/api/leads/${leadId}/detailed-grant-form`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
});
```

## Benefits

1. **Comprehensive Data Collection**: Captures detailed information about startups
2. **Structured Storage**: Separate CSV file for detailed forms
3. **Flexible Form**: Dynamic fields and conditional logic
4. **Better Organization**: Categorized sections for different types of information
5. **Scalable**: Easy to add new fields or modify existing ones

## Migration

- Existing basic grant forms remain unchanged
- New detailed forms are stored separately
- No data migration required
- Backward compatible with existing lead data

## Next Steps

To complete the implementation, you'll need to:

1. **Frontend Integration**: Update the leads page to use the new detailed form
2. **Form Components**: Create React components for the new form structure
3. **Validation**: Implement client-side validation
4. **UI/UX**: Design the form interface with proper styling

The backend is now fully ready to handle the detailed grant form data!
