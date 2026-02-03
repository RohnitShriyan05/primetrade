from sqlalchemy import Column,Integer,String,DateTime,Enum,ForeignKey,Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
import enum
from app.database import Base

class UserRole(str,enum.Enum):
    USER="user"
    ADMIN="admin"

class User(Base):
    __tablename__="users"
    
    id=Column(Integer,primary_key=True,index=True)
    email=Column(String,unique=True,index=True,nullable=False)
    username=Column(String,unique=True,index=True,nullable=False)
    hashedPassword=Column(String,nullable=False)
    role=Column(Enum(UserRole),default=UserRole.USER)
    createdAt=Column(DateTime,default=datetime.utcnow)
    isActive=Column(Boolean,default=True)
    
    tasks=relationship("Task",back_populates="owner")

class Task(Base):
    __tablename__="tasks"
    
    id=Column(Integer,primary_key=True,index=True)
    title=Column(String,nullable=False)
    description=Column(String)
    completed=Column(Boolean,default=False)
    priority=Column(String,default="medium")
    userId=Column(Integer,ForeignKey("users.id"))
    createdAt=Column(DateTime,default=datetime.utcnow)
    updatedAt=Column(DateTime,default=datetime.utcnow,onupdate=datetime.utcnow)
    
    owner=relationship("User",back_populates="tasks")
