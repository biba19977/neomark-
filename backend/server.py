from fastapi import FastAPI, APIRouter, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import ValidationError
from dotenv import load_dotenv
import os
import logging
from pathlib import Path
from datetime import datetime
from typing import List, Optional
import json

# Import models
from models import (
    ContactRequest, QuoteRequest, Contact, Quote,
    ContactResponse, QuoteResponse, ErrorResponse,
    ContactListResponse, QuoteListResponse, Statistics,
    ContactStatus, QuoteStatus
)

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Collections
contacts_collection = db.contacts
quotes_collection = db.quotes

# Create the main app without a prefix
app = FastAPI(title="Néomark Agency API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],  # In production, replace with specific domains
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Health check endpoint
@api_router.get("/")
async def root():
    return {"message": "Néomark Agency API is running", "version": "1.0.0"}

# Contact Form Endpoints
@api_router.post("/contact", response_model=ContactResponse)
async def submit_contact(contact_data: ContactRequest):
    """Submit a new contact form"""
    try:
        # Create contact object
        contact = Contact(
            name=contact_data.name,
            email=contact_data.email,
            phone=contact_data.phone,
            company=contact_data.company,
            subject=contact_data.subject,
            message=contact_data.message
        )
        
        # Insert into database
        result = await contacts_collection.insert_one(contact.dict())
        
        if result.inserted_id:
            logger.info(f"New contact submitted: {contact.email} - {contact.subject}")
            return ContactResponse(
                message="Votre message a été envoyé avec succès ! Nous vous recontacterons dans les 24h.",
                contact_id=contact.id
            )
        else:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to save contact message"
            )
    
    except ValidationError as e:
        logger.error(f"Validation error in contact form: {e}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Données de formulaire invalides"
        )
    except Exception as e:
        logger.error(f"Error submitting contact: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Erreur interne du serveur"
        )

# Quote Request Endpoints
@api_router.post("/quote", response_model=QuoteResponse)
async def submit_quote(quote_data: QuoteRequest):
    """Submit a new quote request"""
    try:
        # Create quote object
        quote = Quote(
            name=quote_data.name,
            email=quote_data.email,
            phone=quote_data.phone,
            company=quote_data.company,
            website=quote_data.website,
            services=quote_data.services,
            budget=quote_data.budget,
            timeline=quote_data.timeline,
            description=quote_data.description,
            projectType=quote_data.projectType
        )
        
        # Insert into database
        result = await quotes_collection.insert_one(quote.dict())
        
        if result.inserted_id:
            logger.info(f"New quote request: {quote.email} - {quote.company} - Services: {len(quote.services)}")
            return QuoteResponse(
                message="Votre demande de devis a été envoyée ! Notre équipe vous contactera sous 24h avec une proposition personnalisée.",
                quote_id=quote.id
            )
        else:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to save quote request"
            )
    
    except ValidationError as e:
        logger.error(f"Validation error in quote form: {e}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Données de formulaire invalides"
        )
    except Exception as e:
        logger.error(f"Error submitting quote: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Erreur interne du serveur"
        )

# Admin Endpoints for retrieving data
@api_router.get("/contacts", response_model=ContactListResponse)
async def get_contacts(
    limit: int = 50,
    offset: int = 0,
    status_filter: Optional[ContactStatus] = None
):
    """Get list of contact messages"""
    try:
        # Build query
        query = {}
        if status_filter:
            query["status"] = status_filter.value
        
        # Get contacts with pagination
        cursor = contacts_collection.find(query).sort("created_at", -1).skip(offset).limit(limit)
        contacts_data = await cursor.to_list(length=limit)
        
        # Convert to Contact objects
        contacts = []
        for contact_data in contacts_data:
            # Remove MongoDB _id field
            contact_data.pop('_id', None)
            contacts.append(Contact(**contact_data))
        
        # Get total count
        total = await contacts_collection.count_documents(query)
        
        return ContactListResponse(contacts=contacts, total=total)
    
    except Exception as e:
        logger.error(f"Error retrieving contacts: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Erreur lors de la récupération des contacts"
        )

@api_router.get("/quotes", response_model=QuoteListResponse)
async def get_quotes(
    limit: int = 50,
    offset: int = 0,
    status_filter: Optional[QuoteStatus] = None
):
    """Get list of quote requests"""
    try:
        # Build query
        query = {}
        if status_filter:
            query["status"] = status_filter.value
        
        # Get quotes with pagination
        cursor = quotes_collection.find(query).sort("created_at", -1).skip(offset).limit(limit)
        quotes_data = await cursor.to_list(length=limit)
        
        # Convert to Quote objects
        quotes = []
        for quote_data in quotes_data:
            # Remove MongoDB _id field
            quote_data.pop('_id', None)
            quotes.append(Quote(**quote_data))
        
        # Get total count
        total = await quotes_collection.count_documents(query)
        
        return QuoteListResponse(quotes=quotes, total=total)
    
    except Exception as e:
        logger.error(f"Error retrieving quotes: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Erreur lors de la récupération des devis"
        )

# Statistics endpoint
@api_router.get("/statistics", response_model=Statistics)
async def get_statistics():
    """Get website statistics"""
    try:
        # Get counts
        total_contacts = await contacts_collection.count_documents({})
        total_quotes = await quotes_collection.count_documents({})
        new_contacts = await contacts_collection.count_documents({"status": "new"})
        pending_quotes = await quotes_collection.count_documents({"status": "pending"})
        completed_quotes = await quotes_collection.count_documents({"status": "completed"})
        
        # Get popular services
        pipeline = [
            {"$unwind": "$services"},
            {"$group": {"_id": "$services", "count": {"$sum": 1}}},
            {"$sort": {"count": -1}},
            {"$limit": 5}
        ]
        
        popular_services_cursor = quotes_collection.aggregate(pipeline)
        popular_services_data = await popular_services_cursor.to_list(length=5)
        
        popular_services = [
            {"service": item["_id"], "count": item["count"]}
            for item in popular_services_data
        ]
        
        return Statistics(
            total_contacts=total_contacts,
            total_quotes=total_quotes,
            new_contacts=new_contacts,
            pending_quotes=pending_quotes,
            completed_quotes=completed_quotes,
            popular_services=popular_services
        )
    
    except Exception as e:
        logger.error(f"Error getting statistics: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Erreur lors de la récupération des statistiques"
        )

# Update contact status
@api_router.patch("/contacts/{contact_id}/status")
async def update_contact_status(contact_id: str, new_status: ContactStatus):
    """Update contact status"""
    try:
        result = await contacts_collection.update_one(
            {"id": contact_id},
            {
                "$set": {
                    "status": new_status.value,
                    "updated_at": datetime.utcnow()
                }
            }
        )
        
        if result.modified_count:
            return {"success": True, "message": "Status updated successfully"}
        else:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Contact not found"
            )
    
    except Exception as e:
        logger.error(f"Error updating contact status: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Erreur lors de la mise à jour du status"
        )

# Update quote status
@api_router.patch("/quotes/{quote_id}/status")
async def update_quote_status(quote_id: str, new_status: QuoteStatus):
    """Update quote status"""
    try:
        result = await quotes_collection.update_one(
            {"id": quote_id},
            {
                "$set": {
                    "status": new_status.value,
                    "updated_at": datetime.utcnow()
                }
            }
        )
        
        if result.modified_count:
            return {"success": True, "message": "Status updated successfully"}
        else:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Quote not found"
            )
    
    except Exception as e:
        logger.error(f"Error updating quote status: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Erreur lors de la mise à jour du status"
        )

# Include the router in the main app
app.include_router(api_router)

# Error handler for validation errors
@app.exception_handler(ValidationError)
async def validation_exception_handler(request, exc):
    return ErrorResponse(
        message="Données invalides",
        errors=[str(error) for error in exc.errors()]
    )

# Startup and shutdown events
@app.on_event("startup")
async def startup_db_client():
    logger.info("Starting up Néomark Agency API...")
    
    # Create indexes for better performance
    await contacts_collection.create_index("email")
    await contacts_collection.create_index("created_at")
    await quotes_collection.create_index("email")
    await quotes_collection.create_index("created_at")
    await quotes_collection.create_index("status")
    
    logger.info("Database indexes created successfully")

@app.on_event("shutdown")
async def shutdown_db_client():
    logger.info("Shutting down Néomark Agency API...")
    client.close()