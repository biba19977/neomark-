# API Contracts - Néomark Agency Website

## Overview
Backend API pour gérer les formulaires de contact et devis du site Néomark Agency.

## Endpoints

### 1. Contact Form API
**POST /api/contact**
```json
{
  "name": "string (required)",
  "email": "string (required, email format)",
  "phone": "string (optional)",
  "company": "string (optional)",
  "subject": "string (required)",
  "message": "string (required)"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Contact message sent successfully",
  "contact_id": "string"
}
```

### 2. Quote Request API
**POST /api/quote**
```json
{
  "name": "string (required)",
  "email": "string (required, email format)",
  "phone": "string (required)",
  "company": "string (required)",
  "website": "string (optional)",
  "services": ["array of strings (required)"],
  "budget": "string (optional)",
  "timeline": "string (optional)",
  "description": "string (required)",
  "projectType": "string (optional)"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Quote request submitted successfully",
  "quote_id": "string"
}
```

### 3. Get Contacts API
**GET /api/contacts**
```json
{
  "contacts": [
    {
      "id": "string",
      "name": "string",
      "email": "string",
      "phone": "string",
      "company": "string",
      "subject": "string",
      "message": "string",
      "created_at": "datetime",
      "status": "string"
    }
  ]
}
```

### 4. Get Quotes API
**GET /api/quotes**
```json
{
  "quotes": [
    {
      "id": "string",
      "name": "string",
      "email": "string",
      "phone": "string",
      "company": "string",
      "website": "string",
      "services": ["array"],
      "budget": "string",
      "timeline": "string",
      "description": "string",
      "projectType": "string",
      "created_at": "datetime",
      "status": "string"
    }
  ]
}
```

## Data Models

### Contact Model
- id: UUID primary key
- name: String (required)
- email: Email (required)
- phone: String (optional)
- company: String (optional)
- subject: String (required)
- message: Text (required)
- status: Enum ["new", "contacted", "closed"]
- created_at: DateTime
- updated_at: DateTime

### Quote Model
- id: UUID primary key
- name: String (required)
- email: Email (required)
- phone: String (required)
- company: String (required)
- website: String (optional)
- services: Array of Strings
- budget: String (optional)
- timeline: String (optional)
- description: Text (required)
- projectType: String (optional)
- status: Enum ["pending", "in_progress", "completed", "rejected"]
- created_at: DateTime
- updated_at: DateTime

## Frontend Integration

### Mock Data to Replace
1. **ContactPage.js**:
   - Remove mock setTimeout in handleContactSubmit
   - Replace with actual API call to /api/contact
   - Add error handling for API failures

2. **ContactPage.js**:
   - Remove mock setTimeout in handleQuoteSubmit
   - Replace with actual API call to /api/quote
   - Add error handling for API failures

### API Integration Steps
1. Create axios instances with proper error handling
2. Add loading states during API calls
3. Display success/error messages using toast system
4. Reset forms after successful submission
5. Add validation feedback for real-time validation

## Error Handling
- 400: Bad Request (validation errors)
- 500: Internal Server Error
- Network errors: Show retry option
- Timeout: Show appropriate message

## Security
- Input validation and sanitization
- Email format validation
- Rate limiting for form submissions
- CORS configuration for frontend domain