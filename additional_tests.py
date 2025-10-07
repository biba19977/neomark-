#!/usr/bin/env python3
"""
Additional specific tests for Néomark Agency API based on user requirements
"""

import requests
import json

BACKEND_URL = "https://agency-upgrade-1.preview.emergentagent.com/api"

def test_all_authorized_services():
    """Test quote form with all 9 authorized services"""
    print("Testing all 9 authorized services...")
    
    authorized_services = [
        "Création de site web",
        "SEO & Référencement", 
        "Publicités Meta & Google",
        "Gestion réseaux sociaux",
        "Email marketing",
        "Analytics & Reporting",
        "Génération de leads IA",
        "Automatisation des tâches",
        "Solutions IA personnalisées"
    ]
    
    quote_data = {
        "name": "Pierre Dubois",
        "email": "pierre.dubois@entreprise.fr",
        "phone": "+33145678901",
        "company": "Entreprise Digitale",
        "website": "https://entreprise-digitale.fr",
        "services": authorized_services,  # All 9 services
        "budget": "10000-20000€",
        "timeline": "3-6 mois",
        "description": "Nous recherchons un partenaire pour une transformation digitale complète de notre entreprise. Nous avons besoin de tous vos services pour créer une présence en ligne forte et automatiser nos processus.",
        "projectType": "Transformation digitale complète"
    }
    
    try:
        response = requests.post(f"{BACKEND_URL}/quote", json=quote_data)
        if response.status_code == 200:
            data = response.json()
            print(f"✅ All 9 services accepted - Quote ID: {data['quote_id']}")
            return True
        else:
            print(f"❌ Failed with status {response.status_code}: {response.text}")
            return False
    except Exception as e:
        print(f"❌ Error: {str(e)}")
        return False

def test_description_length_validation():
    """Test quote description length validation (20-3000 chars)"""
    print("\nTesting description length validation...")
    
    # Test too short description (< 20 chars)
    short_desc_data = {
        "name": "Test User",
        "email": "test@example.com",
        "phone": "+33123456789",
        "company": "Test Company",
        "services": ["Création de site web"],
        "description": "Trop court"  # Only 10 characters
    }
    
    try:
        response = requests.post(f"{BACKEND_URL}/quote", json=short_desc_data)
        if response.status_code == 422:
            print("✅ Correctly rejected description too short (< 20 chars)")
        else:
            print(f"❌ Should have rejected short description, got {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error testing short description: {str(e)}")
        return False
    
    # Test valid description length
    valid_desc_data = {
        "name": "Sophie Laurent",
        "email": "sophie.laurent@startup.fr",
        "phone": "+33198765432",
        "company": "Startup Innovante",
        "services": ["SEO & Référencement", "Email marketing"],
        "description": "Nous sommes une startup en pleine croissance qui a besoin d'améliorer sa visibilité en ligne. Notre objectif est d'augmenter notre trafic organique et de développer une stratégie d'email marketing efficace pour fidéliser nos clients existants et attirer de nouveaux prospects."  # Valid length
    }
    
    try:
        response = requests.post(f"{BACKEND_URL}/quote", json=valid_desc_data)
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Valid description accepted - Quote ID: {data['quote_id']}")
        else:
            print(f"❌ Valid description rejected with status {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error testing valid description: {str(e)}")
        return False
    
    return True

def test_contact_field_validations():
    """Test contact form field length validations"""
    print("\nTesting contact form field validations...")
    
    # Test name too short (< 2 chars)
    short_name_data = {
        "name": "A",  # Only 1 character
        "email": "test@example.com",
        "subject": "Test subject validation",
        "message": "This is a test message for validation."
    }
    
    try:
        response = requests.post(f"{BACKEND_URL}/contact", json=short_name_data)
        if response.status_code == 422:
            print("✅ Correctly rejected name too short (< 2 chars)")
        else:
            print(f"❌ Should have rejected short name, got {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error testing short name: {str(e)}")
        return False
    
    # Test subject too short (< 5 chars)
    short_subject_data = {
        "name": "Test User",
        "email": "test@example.com",
        "subject": "Hi",  # Only 2 characters
        "message": "This is a test message for validation."
    }
    
    try:
        response = requests.post(f"{BACKEND_URL}/contact", json=short_subject_data)
        if response.status_code == 422:
            print("✅ Correctly rejected subject too short (< 5 chars)")
        else:
            print(f"❌ Should have rejected short subject, got {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error testing short subject: {str(e)}")
        return False
    
    return True

def test_mongodb_persistence():
    """Test that data is properly persisted in MongoDB"""
    print("\nTesting MongoDB persistence...")
    
    # Create a contact and verify it appears in the list
    contact_data = {
        "name": "Persistence Test",
        "email": "persistence@test.com",
        "phone": "+33111222333",
        "company": "Test Persistence Co",
        "subject": "Testing data persistence in MongoDB",
        "message": "This contact is created to verify that data is properly stored in MongoDB and can be retrieved."
    }
    
    try:
        # Create contact
        response = requests.post(f"{BACKEND_URL}/contact", json=contact_data)
        if response.status_code != 200:
            print(f"❌ Failed to create contact: {response.status_code}")
            return False
        
        contact_id = response.json()["contact_id"]
        
        # Retrieve contacts and verify our contact exists
        response = requests.get(f"{BACKEND_URL}/contacts")
        if response.status_code != 200:
            print(f"❌ Failed to retrieve contacts: {response.status_code}")
            return False
        
        contacts = response.json()["contacts"]
        found_contact = None
        for contact in contacts:
            if contact["id"] == contact_id:
                found_contact = contact
                break
        
        if found_contact:
            print(f"✅ Contact persisted successfully - ID: {contact_id}")
            # Verify all fields are present
            required_fields = ["id", "name", "email", "subject", "message", "status", "created_at", "updated_at"]
            missing_fields = [field for field in required_fields if field not in found_contact]
            if not missing_fields:
                print("✅ All required fields present in persisted contact")
                return True
            else:
                print(f"❌ Missing fields in persisted contact: {missing_fields}")
                return False
        else:
            print(f"❌ Contact not found in database after creation")
            return False
            
    except Exception as e:
        print(f"❌ Error testing persistence: {str(e)}")
        return False

if __name__ == "__main__":
    print("=" * 60)
    print("ADDITIONAL SPECIFIC TESTS FOR NÉOMARK AGENCY API")
    print("=" * 60)
    
    tests = [
        test_all_authorized_services,
        test_description_length_validation,
        test_contact_field_validations,
        test_mongodb_persistence
    ]
    
    passed = 0
    total = len(tests)
    
    for test in tests:
        if test():
            passed += 1
    
    print("\n" + "=" * 60)
    print("ADDITIONAL TESTS SUMMARY")
    print("=" * 60)
    print(f"Total Tests: {total}")
    print(f"Passed: {passed}")
    print(f"Failed: {total - passed}")
    print(f"Success Rate: {(passed/total)*100:.1f}%")
    
    if passed == total:
        print("\n🎉 All additional tests passed!")
    else:
        print("\n❌ Some additional tests failed!")