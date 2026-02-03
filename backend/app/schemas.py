from pydantic import BaseModel,EmailStr,Field
from typing import Optional
from datetime import datetime

class UserBase(BaseModel):
    email:EmailStr
    username:str

class UserCreate(UserBase):
    password:str=Field(min_length=6)

class UserLogin(BaseModel):
    username:str
    password:str

class UserResponse(UserBase):
    id:int
    role:str
    isActive:bool
    createdAt:datetime
    
    class Config:
        from_attributes=True

class Token(BaseModel):
    accessToken:str
    tokenType:str

class TokenData(BaseModel):
    username:Optional[str]=None
    role:Optional[str]=None

class TaskBase(BaseModel):
    title:str=Field(min_length=1,max_length=200)
    description:Optional[str]=None
    priority:Optional[str]="medium"

class TaskCreate(TaskBase):
    pass

class TaskUpdate(BaseModel):
    title:Optional[str]=Field(None,min_length=1,max_length=200)
    description:Optional[str]=None
    completed:Optional[bool]=None
    priority:Optional[str]=None

class TaskResponse(TaskBase):
    id:int
    completed:bool
    userId:int
    createdAt:datetime
    updatedAt:datetime
    
    class Config:
        from_attributes=True
