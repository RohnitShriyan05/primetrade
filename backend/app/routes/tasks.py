from fastapi import APIRouter,Depends,HTTPException,status
from sqlalchemy.orm import Session
from typing import List
from app.database import getDb
from app.models import Task,User
from app.schemas import TaskCreate,TaskUpdate,TaskResponse
from app.dependencies import getCurrentUser,requireAdmin

router=APIRouter(prefix="/tasks",tags=["Tasks"])

@router.post("/",response_model=TaskResponse,status_code=status.HTTP_201_CREATED)
def createTask(task:TaskCreate,db:Session=Depends(getDb),currentUser:User=Depends(getCurrentUser)):
    newTask=Task(**task.model_dump(),userId=currentUser.id)
    db.add(newTask)
    db.commit()
    db.refresh(newTask)
    return newTask

@router.get("/",response_model=List[TaskResponse])
def getTasks(skip:int=0,limit:int=100,db:Session=Depends(getDb),currentUser:User=Depends(getCurrentUser)):
    tasks=db.query(Task).filter(Task.userId==currentUser.id).offset(skip).limit(limit).all()
    return tasks

@router.get("/{taskId}",response_model=TaskResponse)
def getTask(taskId:int,db:Session=Depends(getDb),currentUser:User=Depends(getCurrentUser)):
    task=db.query(Task).filter(Task.id==taskId).first()
    if not task:
        raise HTTPException(status_code=404,detail="Task not found")
    if task.userId!=currentUser.id and currentUser.role.value!="admin":
        raise HTTPException(status_code=403,detail="Not authorized to access this task")
    return task

@router.put("/{taskId}",response_model=TaskResponse)
def updateTask(taskId:int,taskUpdate:TaskUpdate,db:Session=Depends(getDb),currentUser:User=Depends(getCurrentUser)):
    task=db.query(Task).filter(Task.id==taskId).first()
    if not task:
        raise HTTPException(status_code=404,detail="Task not found")
    if task.userId!=currentUser.id and currentUser.role.value!="admin":
        raise HTTPException(status_code=403,detail="Not authorized to update this task")
    for key,value in taskUpdate.model_dump(exclude_unset=True).items():
        setattr(task,key,value)
    db.commit()
    db.refresh(task)
    return task

@router.delete("/{taskId}",status_code=status.HTTP_204_NO_CONTENT)
def deleteTask(taskId:int,db:Session=Depends(getDb),currentUser:User=Depends(getCurrentUser)):
    task=db.query(Task).filter(Task.id==taskId).first()
    if not task:
        raise HTTPException(status_code=404,detail="Task not found")
    if task.userId!=currentUser.id and currentUser.role.value!="admin":
        raise HTTPException(status_code=403,detail="Not authorized to delete this task")
    db.delete(task)
    db.commit()
    return None

@router.get("/all/admin",response_model=List[TaskResponse])
def getAllTasksAdmin(skip:int=0,limit:int=100,db:Session=Depends(getDb),admin:User=Depends(requireAdmin)):
    tasks=db.query(Task).offset(skip).limit(limit).all()
    return tasks
