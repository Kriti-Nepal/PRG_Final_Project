from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from sqlalchemy.orm import Session
from pydantic import BaseModel

from database import SessionLocal, engine, Base
from models import User, Transaction

from passlib.context import CryptContext


# -------------------------------
# DATABASE INIT
# -------------------------------

Base.metadata.create_all(bind=engine)


# -------------------------------
# APP
# -------------------------------

app = FastAPI()


# -------------------------------
# CORS (React Frontend)
# -------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# -------------------------------
# PASSWORD HASHING
# -------------------------------

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


# -------------------------------
# DATABASE CONNECTION
# -------------------------------

def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


# -------------------------------
# REQUEST MODELS
# -------------------------------

class SignupData(BaseModel):
    name: str
    email: str
    password: str


class LoginData(BaseModel):
    email: str
    password: str


class TransactionData(BaseModel):
    title: str
    amount: float
    category: str
    type: str


class ChatData(BaseModel):
    message: str


# -------------------------------
# HOME
# -------------------------------

@app.get("/")
def home():
    return {
        "message": "FinWise API Running Successfully"
    }


# -------------------------------
# SIGNUP
# -------------------------------

@app.post("/signup")
def signup(
    user: SignupData,
    db: Session = Depends(get_db)
):

    existing_user = (
        db.query(User)
        .filter(User.email == user.email)
        .first()
    )

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already exists"
        )

    hashed_password = pwd_context.hash(user.password)

    new_user = User(
        name=user.name,
        email=user.email,
        password=hashed_password
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "Account created successfully",
        "user_id": new_user.id
    }


# -------------------------------
# LOGIN (FIXED + DEBUG SAFE)
# -------------------------------

@app.post("/login")
def login(data: LoginData, db: Session = Depends(get_db)):

    try:
        user = db.query(User).filter(User.email == data.email).first()

        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        if not user.password:
            raise HTTPException(status_code=500, detail="User password missing in DB")

        if not pwd_context.verify(data.password, user.password):
            raise HTTPException(status_code=401, detail="Wrong password")

        return {
            "message": "Login successful",
            "user_id": user.id,
            "name": user.name,
            "email": user.email
        }

    except Exception as e:
        print("LOGIN ERROR:", str(e))
        raise


# -------------------------------
# ADD TRANSACTION
# -------------------------------

@app.post("/transactions/{user_id}")
def add_transaction(
    user_id: int,
    data: TransactionData,
    db: Session = Depends(get_db)
):

    transaction = Transaction(
        title=data.title,
        amount=data.amount,
        category=data.category,
        type=data.type,
        user_id=user_id
    )

    db.add(transaction)
    db.commit()
    db.refresh(transaction)

    return {
        "message": "Transaction added",
        "id": transaction.id
    }


# -------------------------------
# GET TRANSACTIONS
# -------------------------------

@app.get("/transactions/{user_id}")
def get_transactions(
    user_id: int,
    db: Session = Depends(get_db)
):

    transactions = (
        db.query(Transaction)
        .filter(Transaction.user_id == user_id)
        .all()
    )

    return transactions


# -------------------------------
# AI FINANCE ASSISTANT
# -------------------------------

@app.post("/chat")
def finance_chat(chat: ChatData):

    msg = chat.message.lower()

    if "save" in msg:
        answer = "Try following the 50/30/20 rule: 50% needs, 30% wants, 20% savings."

    elif "expense" in msg:
        answer = "Track recurring expenses and reduce unnecessary subscriptions."

    elif "investment" in msg:
        answer = "Consider diversifying investments based on your risk profile."

    else:
        answer = "I am your FinWise AI Assistant. Ask me about saving, expenses, or investments."

    return {
        "reply": answer
    }