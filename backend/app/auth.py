from datetime import datetime,timedelta
from typing import Optional
from jose import JWTError,jwt
from passlib.context import CryptContext
from app.config import settings
from app.schemas import TokenData

pwdContext=CryptContext(schemes=["bcrypt"],deprecated="auto")

def verifyPassword(plainPassword,hashedPassword):
    return pwdContext.verify(plainPassword,hashedPassword)

def getPasswordHash(password):
    return pwdContext.hash(password)

def createAccessToken(data:dict,expiresMinutes:Optional[int]=None):
    toEncode=data.copy()
    if expiresMinutes:
        expire=datetime.utcnow()+timedelta(minutes=expiresMinutes)
    else:
        expire=datetime.utcnow()+timedelta(minutes=settings.access_token_expire_minutes)
    toEncode.update({"exp":expire})
    encodedJwt=jwt.encode(toEncode,settings.secret_key,algorithm=settings.algorithm)
    return encodedJwt

def verifyToken(token:str):
    try:
        payload=jwt.decode(token,settings.secret_key,algorithms=[settings.algorithm])
        username:str=payload.get("sub")
        role:str=payload.get("role")
        if username is None:
            return None
        return TokenData(username=username,role=role)
    except JWTError:
        return None
