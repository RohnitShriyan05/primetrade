from fastapi import Depends,HTTPException,status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from app.database import getDb
from app.models import User,UserRole
from app.auth import verifyToken

oauth2Scheme=OAuth2PasswordBearer(tokenUrl="/api/v1/auth/login")

def getCurrentUser(token:str=Depends(oauth2Scheme),db:Session=Depends(getDb)):
    credentialsException=HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate":"Bearer"}
    )
    tokenData=verifyToken(token)
    if tokenData is None:
        raise credentialsException
    user=db.query(User).filter(User.username==tokenData.username).first()
    if user is None:
        raise credentialsException
    if not user.isActive:
        raise HTTPException(status_code=400,detail="Inactive user")
    return user

def requireAdmin(currentUser:User=Depends(getCurrentUser)):
    if currentUser.role!=UserRole.ADMIN:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin privileges required"
        )
    return currentUser
