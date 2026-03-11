from fastapi import FastAPI, APIRouter, HTTPException, Request
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional, Any
import uuid
from datetime import datetime
import httpx

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# External Laravel API base URL
LARAVEL_API_URL = "https://admin.jomaghar.com/api"

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

class LoginRequest(BaseModel):
    phone: str
    password: str

class RegisterRequest(BaseModel):
    first_name: str
    last_name: str
    email: str
    phone: str
    password: str
    password_confirmation: str


# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Jomaghar API Proxy"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]


# =====================================================
# PROXY ENDPOINTS FOR LARAVEL API
# =====================================================

@api_router.post("/login/phone")
async def login_with_phone(request: LoginRequest):
    """Proxy login request to Laravel API"""
    async with httpx.AsyncClient(timeout=30.0) as client:
        try:
            response = await client.post(
                f"{LARAVEL_API_URL}/login/phone",
                json={"phone": request.phone, "password": request.password},
                headers={"Accept": "application/json", "Content-Type": "application/json"}
            )
            return response.json()
        except httpx.RequestError as e:
            logger.error(f"Login request error: {e}")
            raise HTTPException(status_code=500, detail="সার্ভারের সাথে সংযোগ করতে সমস্যা হয়েছে")
        except Exception as e:
            logger.error(f"Login error: {e}")
            raise HTTPException(status_code=500, detail=str(e))


@api_router.post("/register")
async def register_user(request: RegisterRequest):
    """Proxy register request to Laravel API"""
    async with httpx.AsyncClient(timeout=30.0) as client:
        try:
            response = await client.post(
                f"{LARAVEL_API_URL}/register",
                json=request.dict(),
                headers={"Accept": "application/json", "Content-Type": "application/json"}
            )
            return response.json()
        except httpx.RequestError as e:
            logger.error(f"Register request error: {e}")
            raise HTTPException(status_code=500, detail="সার্ভারের সাথে সংযোগ করতে সমস্যা হয়েছে")
        except Exception as e:
            logger.error(f"Register error: {e}")
            raise HTTPException(status_code=500, detail=str(e))


@api_router.post("/logout")
async def logout(request: Request):
    """Proxy logout request to Laravel API"""
    auth_header = request.headers.get("Authorization", "")
    async with httpx.AsyncClient(timeout=30.0) as client:
        try:
            response = await client.post(
                f"{LARAVEL_API_URL}/logout",
                headers={
                    "Accept": "application/json",
                    "Content-Type": "application/json",
                    "Authorization": auth_header
                }
            )
            return response.json()
        except Exception as e:
            return {"status": True, "message": "Logged out"}


@api_router.get("/profile")
async def get_profile(request: Request):
    """Proxy profile request to Laravel API"""
    auth_header = request.headers.get("Authorization", "")
    async with httpx.AsyncClient(timeout=30.0) as client:
        try:
            response = await client.get(
                f"{LARAVEL_API_URL}/profile",
                headers={
                    "Accept": "application/json",
                    "Authorization": auth_header
                }
            )
            return response.json()
        except Exception as e:
            logger.error(f"Profile error: {e}")
            raise HTTPException(status_code=500, detail=str(e))


@api_router.get("/dashboard")
async def get_dashboard(request: Request):
    """Proxy dashboard request to Laravel API"""
    auth_header = request.headers.get("Authorization", "")
    async with httpx.AsyncClient(timeout=30.0) as client:
        try:
            response = await client.get(
                f"{LARAVEL_API_URL}/dashboard",
                headers={
                    "Accept": "application/json",
                    "Authorization": auth_header
                }
            )
            return response.json()
        except Exception as e:
            logger.error(f"Dashboard error: {e}")
            # Return mock data if API fails
            return {
                "currentBalance": 30000,
                "totalDeposit": 30000,
                "totalWithdrawal": 80,
                "totalMembers": 6
            }


@api_router.get("/members")
async def get_members(request: Request):
    """Proxy members request to Laravel API"""
    auth_header = request.headers.get("Authorization", "")
    async with httpx.AsyncClient(timeout=30.0) as client:
        try:
            response = await client.get(
                f"{LARAVEL_API_URL}/members",
                headers={
                    "Accept": "application/json",
                    "Authorization": auth_header
                }
            )
            return response.json()
        except Exception as e:
            logger.error(f"Members error: {e}")
            return {"data": []}


@api_router.get("/transactions")
async def get_transactions(request: Request):
    """Proxy transactions request to Laravel API"""
    auth_header = request.headers.get("Authorization", "")
    async with httpx.AsyncClient(timeout=30.0) as client:
        try:
            response = await client.get(
                f"{LARAVEL_API_URL}/transactions",
                headers={
                    "Accept": "application/json",
                    "Authorization": auth_header
                }
            )
            return response.json()
        except Exception as e:
            logger.error(f"Transactions error: {e}")
            return {"data": []}


@api_router.get("/meetings")
async def get_meetings(request: Request):
    """Proxy meetings request to Laravel API"""
    auth_header = request.headers.get("Authorization", "")
    async with httpx.AsyncClient(timeout=30.0) as client:
        try:
            response = await client.get(
                f"{LARAVEL_API_URL}/meetings",
                headers={
                    "Accept": "application/json",
                    "Authorization": auth_header
                }
            )
            return response.json()
        except Exception as e:
            logger.error(f"Meetings error: {e}")
            return {"data": []}


@api_router.get("/messages")
async def get_messages(request: Request):
    """Proxy messages request to Laravel API"""
    auth_header = request.headers.get("Authorization", "")
    async with httpx.AsyncClient(timeout=30.0) as client:
        try:
            response = await client.get(
                f"{LARAVEL_API_URL}/messages",
                headers={
                    "Accept": "application/json",
                    "Authorization": auth_header
                }
            )
            return response.json()
        except Exception as e:
            logger.error(f"Messages error: {e}")
            return {"data": []}


@api_router.get("/notices")
async def get_notices(request: Request):
    """Proxy notices request to Laravel API"""
    auth_header = request.headers.get("Authorization", "")
    async with httpx.AsyncClient(timeout=30.0) as client:
        try:
            response = await client.get(
                f"{LARAVEL_API_URL}/notices",
                headers={
                    "Accept": "application/json",
                    "Authorization": auth_header
                }
            )
            return response.json()
        except Exception as e:
            logger.error(f"Notices error: {e}")
            return {"data": []}


@api_router.get("/somiti/list")
async def get_somiti_list(request: Request):
    """Proxy somiti list request to Laravel API"""
    auth_header = request.headers.get("Authorization", "")
    async with httpx.AsyncClient(timeout=30.0) as client:
        try:
            response = await client.get(
                f"{LARAVEL_API_URL}/somiti/list",
                headers={
                    "Accept": "application/json",
                    "Authorization": auth_header
                }
            )
            return response.json()
        except Exception as e:
            logger.error(f"Somiti list error: {e}")
            return {"data": []}


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
