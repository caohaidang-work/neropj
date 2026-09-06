from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from requests.auth import HTTPBasicAuth
import requests
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

CLIENT_ID = os.getenv("SPOTIFY_CLIENT_ID")
CLIENT_SECRET = os.getenv("SPOTIFY_CLIENT_SECRET")
REDIRECT_URI = os.getenv("SPOTIFY_REDIRECT_URI")

print("CLIENT_ID:", CLIENT_ID)
print("CLIENT_SECRET:", CLIENT_SECRET)
print("REDIRECT_URI:", REDIRECT_URI)

class AuthCode(BaseModel):
    code: str

@app.get("/")
def root():
    return {"message": "Backend running"}

@app.post("/auth/token")
def exchange_token(auth: AuthCode):
    url = "https://accounts.spotify.com/api/token"

    response = requests.post(
        url,
        data={
            "grant_type": "authorization_code",
            "code": auth.code,
            "redirect_uri": REDIRECT_URI,
        },
        auth=HTTPBasicAuth(
            CLIENT_ID,
            CLIENT_SECRET
        ),
    )

    print(response.status_code)
    print(response.text)

    return response.json()