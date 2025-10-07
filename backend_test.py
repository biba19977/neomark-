#!/usr/bin/env python3
"""
Comprehensive Backend Tests for Néomark Agency API
Tests all endpoints including contact forms, quote requests, and admin endpoints
"""

import requests
import json
import os
from datetime import datetime
import uuid

# Get backend URL from environment
BACKEND_URL = "https://agency-upgrade-1.preview.emergentagent.com/api"

class NeomarkAPITester:
    def __init__(self):
        self.base_url = BACKEND_URL
        self.test_results = []
        self.created_contacts = []
        self.created_quotes = []
        
    def log_test(self, test_name, success, details="", response_data=None):
        """Log test results"""
        result = {
            "test": test_name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat()
        }
        if response_data:
            result["response"] = response_data
        self.test_results.append(result)
        
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} - {test_name}")
        if details:
            print(f"   Details: {details}")
        if not success and response_data:
            print(f"   Response: {response_data}")
        print()

    def test_health_check(self):
        """Test API health check endpoint"""
        try:
            response = requests.get(f"{self.base_url}/")
            if response.status_code == 200:
                data = response.json()
                if "message" in data and "version" in data:
                    self.log_test("Health Check", True, f"API is running - {data['message']}")
                    return True
                else:
                    self.log_test("Health Check", False, "Invalid response format", data)
                    return False
            else:
                self.log_test("Health Check", False, f"Status code: {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Health Check", False, f"Connection error: {str(e)}")
            return False

    def test_contact_form_valid(self):
        """Test contact form with valid data"""
        contact_data = {
            "name": "Jean Dupont",
            "email": "jean.dupont@example.com",
            "phone": "+33123456789",
            "company": "Entreprise Test",
            "subject": "Demande d'information sur vos services",
            "message": "Bonjour, je souhaiterais avoir plus d'informations sur vos services de création de site web. Pouvez-vous me contacter ?"
        }
        
        try:
            response = requests.post(f"{self.base_url}/contact", json=contact_data)
            if response.status_code == 200:
                data = response.json()
                if "contact_id" in data and "message" in data:
                    self.created_contacts.append(data["contact_id"])
                    self.log_test("Contact Form - Valid Data", True, f"Contact created with ID: {data['contact_id']}")
                    return True
                else:
                    self.log_test("Contact Form - Valid Data", False, "Invalid response format", data)
                    return False
            else:
                self.log_test("Contact Form - Valid Data", False, f"Status code: {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Contact Form - Valid Data", False, f"Request error: {str(e)}")
            return False

    def test_contact_form_invalid_email(self):
        """Test contact form with invalid email"""
        contact_data = {
            "name": "Test User",
            "email": "invalid-email",
            "phone": "+33123456789",
            "company": "Test Company",
            "subject": "Test subject for validation",
            "message": "This is a test message to check email validation."
        }
        
        try:
            response = requests.post(f"{self.base_url}/contact", json=contact_data)
            if response.status_code == 422:  # Validation error expected
                self.log_test("Contact Form - Invalid Email", True, "Correctly rejected invalid email")
                return True
            else:
                self.log_test("Contact Form - Invalid Email", False, f"Expected 422, got {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Contact Form - Invalid Email", False, f"Request error: {str(e)}")
            return False

    def test_contact_form_missing_fields(self):
        """Test contact form with missing required fields"""
        contact_data = {
            "name": "Test User",
            "email": "test@example.com"
            # Missing subject and message
        }
        
        try:
            response = requests.post(f"{self.base_url}/contact", json=contact_data)
            if response.status_code == 422:  # Validation error expected
                self.log_test("Contact Form - Missing Fields", True, "Correctly rejected missing required fields")
                return True
            else:
                self.log_test("Contact Form - Missing Fields", False, f"Expected 422, got {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Contact Form - Missing Fields", False, f"Request error: {str(e)}")
            return False

    def test_quote_form_valid(self):
        """Test quote form with valid data and multiple services"""
        quote_data = {
            "name": "Marie Martin",
            "email": "marie.martin@startup.com",
            "phone": "+33987654321",
            "company": "Startup Innovante",
            "website": "https://startup-innovante.com",
            "services": [
                "Création de site web",
                "SEO & Référencement",
                "Publicités Meta & Google"
            ],
            "budget": "5000-10000€",
            "timeline": "2-3 mois",
            "description": "Nous sommes une startup dans le domaine de la technologie et nous avons besoin d'une présence web complète avec un site moderne, une stratégie SEO efficace et des campagnes publicitaires pour générer des leads qualifiés.",
            "projectType": "Site vitrine + E-commerce"
        }
        
        try:
            response = requests.post(f"{self.base_url}/quote", json=quote_data)
            if response.status_code == 200:
                data = response.json()
                if "quote_id" in data and "message" in data:
                    self.created_quotes.append(data["quote_id"])
                    self.log_test("Quote Form - Valid Data", True, f"Quote created with ID: {data['quote_id']}")
                    return True
                else:
                    self.log_test("Quote Form - Valid Data", False, "Invalid response format", data)
                    return False
            else:
                self.log_test("Quote Form - Valid Data", False, f"Status code: {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Quote Form - Valid Data", False, f"Request error: {str(e)}")
            return False

    def test_quote_form_invalid_service(self):
        """Test quote form with invalid service"""
        quote_data = {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "+33123456789",
            "company": "Test Company",
            "services": ["Invalid Service", "Another Invalid Service"],
            "description": "This is a test description for quote validation with invalid services."
        }
        
        try:
            response = requests.post(f"{self.base_url}/quote", json=quote_data)
            if response.status_code == 422:  # Validation error expected
                self.log_test("Quote Form - Invalid Service", True, "Correctly rejected invalid services")
                return True
            else:
                self.log_test("Quote Form - Invalid Service", False, f"Expected 422, got {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Quote Form - Invalid Service", False, f"Request error: {str(e)}")
            return False

    def test_quote_form_no_services(self):
        """Test quote form with no services selected"""
        quote_data = {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "+33123456789",
            "company": "Test Company",
            "services": [],  # Empty services array
            "description": "This is a test description for quote validation with no services selected."
        }
        
        try:
            response = requests.post(f"{self.base_url}/quote", json=quote_data)
            if response.status_code == 422:  # Validation error expected
                self.log_test("Quote Form - No Services", True, "Correctly rejected empty services")
                return True
            else:
                self.log_test("Quote Form - No Services", False, f"Expected 422, got {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Quote Form - No Services", False, f"Request error: {str(e)}")
            return False

    def test_get_contacts(self):
        """Test retrieving contacts list"""
        try:
            response = requests.get(f"{self.base_url}/contacts")
            if response.status_code == 200:
                data = response.json()
                if "contacts" in data and "total" in data:
                    self.log_test("Get Contacts", True, f"Retrieved {data['total']} contacts")
                    return True
                else:
                    self.log_test("Get Contacts", False, "Invalid response format", data)
                    return False
            else:
                self.log_test("Get Contacts", False, f"Status code: {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Get Contacts", False, f"Request error: {str(e)}")
            return False

    def test_get_quotes(self):
        """Test retrieving quotes list"""
        try:
            response = requests.get(f"{self.base_url}/quotes")
            if response.status_code == 200:
                data = response.json()
                if "quotes" in data and "total" in data:
                    self.log_test("Get Quotes", True, f"Retrieved {data['total']} quotes")
                    return True
                else:
                    self.log_test("Get Quotes", False, "Invalid response format", data)
                    return False
            else:
                self.log_test("Get Quotes", False, f"Status code: {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Get Quotes", False, f"Request error: {str(e)}")
            return False

    def test_get_statistics(self):
        """Test retrieving website statistics"""
        try:
            response = requests.get(f"{self.base_url}/statistics")
            if response.status_code == 200:
                data = response.json()
                required_fields = ["total_contacts", "total_quotes", "new_contacts", "pending_quotes", "completed_quotes", "popular_services"]
                if all(field in data for field in required_fields):
                    self.log_test("Get Statistics", True, f"Statistics: {data['total_contacts']} contacts, {data['total_quotes']} quotes")
                    return True
                else:
                    missing = [field for field in required_fields if field not in data]
                    self.log_test("Get Statistics", False, f"Missing fields: {missing}", data)
                    return False
            else:
                self.log_test("Get Statistics", False, f"Status code: {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Get Statistics", False, f"Request error: {str(e)}")
            return False

    def test_contact_pagination(self):
        """Test contact pagination"""
        try:
            response = requests.get(f"{self.base_url}/contacts?limit=5&offset=0")
            if response.status_code == 200:
                data = response.json()
                if "contacts" in data and len(data["contacts"]) <= 5:
                    self.log_test("Contact Pagination", True, f"Pagination working - got {len(data['contacts'])} contacts")
                    return True
                else:
                    self.log_test("Contact Pagination", False, "Pagination not working correctly", data)
                    return False
            else:
                self.log_test("Contact Pagination", False, f"Status code: {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Contact Pagination", False, f"Request error: {str(e)}")
            return False

    def test_quote_pagination(self):
        """Test quote pagination"""
        try:
            response = requests.get(f"{self.base_url}/quotes?limit=5&offset=0")
            if response.status_code == 200:
                data = response.json()
                if "quotes" in data and len(data["quotes"]) <= 5:
                    self.log_test("Quote Pagination", True, f"Pagination working - got {len(data['quotes'])} quotes")
                    return True
                else:
                    self.log_test("Quote Pagination", False, "Pagination not working correctly", data)
                    return False
            else:
                self.log_test("Quote Pagination", False, f"Status code: {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Quote Pagination", False, f"Request error: {str(e)}")
            return False

    def run_all_tests(self):
        """Run all backend tests"""
        print("=" * 60)
        print("NÉOMARK AGENCY API - BACKEND TESTS")
        print("=" * 60)
        print(f"Testing API at: {self.base_url}")
        print()
        
        # Test sequence
        tests = [
            self.test_health_check,
            self.test_contact_form_valid,
            self.test_contact_form_invalid_email,
            self.test_contact_form_missing_fields,
            self.test_quote_form_valid,
            self.test_quote_form_invalid_service,
            self.test_quote_form_no_services,
            self.test_get_contacts,
            self.test_get_quotes,
            self.test_get_statistics,
            self.test_contact_pagination,
            self.test_quote_pagination
        ]
        
        passed = 0
        total = len(tests)
        
        for test in tests:
            if test():
                passed += 1
        
        print("=" * 60)
        print("TEST SUMMARY")
        print("=" * 60)
        print(f"Total Tests: {total}")
        print(f"Passed: {passed}")
        print(f"Failed: {total - passed}")
        print(f"Success Rate: {(passed/total)*100:.1f}%")
        print()
        
        if self.created_contacts:
            print(f"Created {len(self.created_contacts)} test contacts")
        if self.created_quotes:
            print(f"Created {len(self.created_quotes)} test quotes")
        
        return passed == total

if __name__ == "__main__":
    tester = NeomarkAPITester()
    success = tester.run_all_tests()
    
    if success:
        print("🎉 All tests passed!")
        exit(0)
    else:
        print("❌ Some tests failed!")
        exit(1)