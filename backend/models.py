from pydantic import BaseModel, Field, EmailStr, validator
from typing import List, Optional, Literal
from datetime import datetime
import uuid
from enum import Enum

class ContactStatus(str, Enum):
    NEW = "new"
    CONTACTED = "contacted"
    CLOSED = "closed"

class QuoteStatus(str, Enum):
    PENDING = "pending"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"
    REJECTED = "rejected"

# Request Models
class ContactRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    phone: Optional[str] = Field(None, max_length=20)
    company: Optional[str] = Field(None, max_length=100)
    subject: str = Field(..., min_length=5, max_length=200)
    message: str = Field(..., min_length=10, max_length=2000)

    @validator('name')
    def validate_name(cls, v):
        if not v.strip():
            raise ValueError('Name cannot be empty')
        return v.strip()

    @validator('message')
    def validate_message(cls, v):
        if not v.strip():
            raise ValueError('Message cannot be empty')
        return v.strip()

class QuoteRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    phone: str = Field(..., min_length=10, max_length=20)
    company: str = Field(..., min_length=2, max_length=100)
    website: Optional[str] = Field(None, max_length=200)
    services: List[str] = Field(..., min_items=1)
    budget: Optional[str] = Field(None, max_length=50)
    timeline: Optional[str] = Field(None, max_length=50)
    description: str = Field(..., min_length=20, max_length=3000)
    projectType: Optional[str] = Field(None, max_length=100)

    @validator('services')
    def validate_services(cls, v):
        if not v or len(v) == 0:
            raise ValueError('At least one service must be selected')
        valid_services = [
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
        for service in v:
            if service not in valid_services:
                raise ValueError(f'Invalid service: {service}')
        return v

    @validator('website')
    def validate_website(cls, v):
        if v and v.strip():
            url = v.strip()
            if not url.startswith(('http://', 'https://')):
                url = 'https://' + url
            return url
        return v

# Database Models
class Contact(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    company: Optional[str] = None
    subject: str
    message: str
    status: ContactStatus = ContactStatus.NEW
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        use_enum_values = True

class Quote(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    company: str
    website: Optional[str] = None
    services: List[str]
    budget: Optional[str] = None
    timeline: Optional[str] = None
    description: str
    projectType: Optional[str] = None
    status: QuoteStatus = QuoteStatus.PENDING
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        use_enum_values = True

# Response Models
class ContactResponse(BaseModel):
    success: bool = True
    message: str
    contact_id: str

class QuoteResponse(BaseModel):
    success: bool = True
    message: str
    quote_id: str

class ErrorResponse(BaseModel):
    success: bool = False
    message: str
    errors: Optional[List[str]] = None

class ContactListResponse(BaseModel):
    contacts: List[Contact]
    total: int

class QuoteListResponse(BaseModel):
    quotes: List[Quote]
    total: int

# Statistics Models
class Statistics(BaseModel):
    total_contacts: int = 0
    total_quotes: int = 0
    new_contacts: int = 0
    pending_quotes: int = 0
    completed_quotes: int = 0
    popular_services: List[dict] = []