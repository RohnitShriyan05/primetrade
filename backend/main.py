from fastapi import FastAPI,Request,status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from app.routes import auth,tasks
from app.database import Base,engine

Base.metadata.create_all(bind=engine,checkfirst=True)

app=FastAPI(
    title="PrimeTrade API",
    description="Scalable REST API with Authentication & Role-Based Access",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.exception_handler(RequestValidationError)
async def validationExceptionHandler(request:Request,exc:RequestValidationError):
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={"detail":exc.errors(),"message":"Validation error"}
    )

@app.exception_handler(Exception)
async def globalExceptionHandler(request:Request,exc:Exception):
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"detail":"Internal server error","message":str(exc)}
    )

@app.get("/")
def root():
    return {"message":"PrimeTrade API v1.0","docs":"/docs"}

@app.get("/health")
def health():
    return {"status":"healthy"}

app.include_router(auth.router,prefix="/api/v1")
app.include_router(tasks.router,prefix="/api/v1")
