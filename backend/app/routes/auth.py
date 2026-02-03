from fastapi import APIRouter,Depends,HTTPException,status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from app.database import getDb
from app.models import User
from app.schemas import UserCreate,UserResponse,Token
from app.auth import getPasswordHash,verifyPassword,createAccessToken
from app.dependencies import getCurrentUser

router=APIRouter(prefix="/auth",tags=["Authentication"])

@router.post("/register",response_model=UserResponse,status_code=status.HTTP_201_CREATED)
def register(user:UserCreate,db:Session=Depends(getDb)):
    dbUser=db.query(User).filter(User.email==user.email).first()
    if dbUser:
        raise HTTPException(status_code=400,detail="Email already registered")
    dbUser=db.query(User).filter(User.username==user.username).first()
    if dbUser:
        raise HTTPException(status_code=400,detail="Username already taken")
    hashedPassword=getPasswordHash(user.password)
    newUser=User(
        email=user.email,
        username=user.username,
        hashedPassword=hashedPassword
    )
    db.add(newUser)
    db.commit()
    db.refresh(newUser)
    return newUser

@router.post("/register/admin",response_model=UserResponse,status_code=status.HTTP_201_CREATED)
def registerAdmin(user:UserCreate,db:Session=Depends(getDb)):
    dbUser=db.query(User).filter(User.email==user.email).first()
    if dbUser:
        raise HTTPException(status_code=400,detail="Email already registered")
    dbUser=db.query(User).filter(User.username==user.username).first()
    if dbUser:
        raise HTTPException(status_code=400,detail="Username already taken")
    hashedPassword=getPasswordHash(user.password)
    from app.models import UserRole
    newUser=User(
        email=user.email,
        username=user.username,
        hashedPassword=hashedPassword,
        role=UserRole.ADMIN
    )
    db.add(newUser)
    db.commit()
    db.refresh(newUser)
    return newUser

@router.post("/login",response_model=Token)
def login(formData:OAuth2PasswordRequestForm=Depends(),db:Session=Depends(getDb)):
    user=db.query(User).filter(User.username==formData.username).first()
    if not user or not verifyPassword(formData.password,user.hashedPassword):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate":"Bearer"}
        )
    if not user.isActive:
        raise HTTPException(status_code=400,detail="Inactive user")
    accessToken=createAccessToken(data={"sub":user.username,"role":user.role.value})
    return {"accessToken":accessToken,"tokenType":"bearer"}

@router.get("/me",response_model=UserResponse)
def readUsersMe(currentUser:User=Depends(getCurrentUser)):
    return currentUser
