from fastapi import Depends, FastAPI
from models import Product
from fastapi.middleware.cors import CORSMiddleware # To Allow requests from another server


#! Database file import statement
from database import session, engine
import database_model
from sqlalchemy.orm import Session


app = FastAPI()

database_model.Base.metadata.create_all(bind=engine)

#? MiddleWare
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # ya specific origin likh sakte ho e.g. ["http://localhost:5173"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


#? GET Requests
@app.get("/")
def greet():
    return "Hello from Fast API. This is our First Python Server ... "



#? Play with some Data
products = [
    Product(id=1, name="Laptop", description="Gaming Laptop", price=65000, quantity=20),
    Product(id=2, name="Phone", description="Gaming Phone", price=20000, quantity=12),
    Product(id=3, name="Buds", description="Nice Speakers", price=1200, quantity=1),
    Product(id=4, name="Mouse", description="Gaming Mouse", price=450, quantity=8)
]

#* Initialize some data in DB
def init_db():
    db = session()
    # when the server is update it will give you error because data duplicate data insert, so we can write here a condition
    count = db.query(database_model.Product).count()
    if count == 0:
        for prod in products:
            db.add(database_model.Product(**prod.model_dump())) # double star is for unpacking(it give you key value pair because in our data there is no key value pair) || and model_dump is a dictionary
        db.commit()

init_db() # without this your data is not going in Database

#!-------------------------------------
def get_db():
    db = session()
    try:
        yield db
    finally:
        db.close()



@app.get("/product")
def get_all_product(db: Session = Depends(get_db)):
    db_products = db.query(database_model.Product).all()
    return db_products

#? Dynamic Get Mapping (Access by ID)
@app.get("/product/{id}")
def getterfunc(id:int, db:Session = Depends(get_db)):
    #? Check Mark of Data Retrieve or NOT
    db_product = db.query(database_model.Product).filter(database_model.Product.id == id).first()
    if db_product:
            return db_product
    return "No Data Found" 




#!  POST & PUT Requests are Working on PostMan and Thunder Client(VS Code Extension) 
#? POST Requests
@app.post("/create")
def create_product(prod: Product, db:Session = Depends(get_db)): # this is a Product class(from Model.py) where we define the structure of dataq so data is coming in this format using POSTMAN
    #? Add Query in FastAPI
    db.add(database_model.Product(**prod.model_dump()))
    db.commit() # agar db me kuch nayi cheez add ho rhi hai ya fir update ho rhi hai
    return "Data Successfully Inserting in Database"


#? PUT Request(Update Product)
@app.put("/update/{id}") 
def update_product(id:int, prod: Product, db:Session = Depends(get_db)):
    db_product = db.query(database_model.Product).filter(database_model.Product.id == id).first()
    if db_product:
        db_product.name = prod.name
        db_product.description = prod.description
        db_product.price = prod.price
        db_product.quantity = prod.quantity
        
        db.commit() #? Because of Updation (here we update some data so we need to write commit) 
        return "Product Updated Successfully"
        
    return "ID Not Found 404"
    #* Update ke time per postman me hume pura object bhejna padega sabhi fields ke saath with the id lekin agar user vha per id ke saath kuch bhi karta hai mtlb agar change karne ki koshish karta hai id ko to vo vha per to successfull dikhega lekin database me update hi nahi hoga id ka kyuki humne name, description, price, quantity ko hi update kar rkha hai database me




#? DELETE Request
@app.delete("/deletedata/{id}")
def delProduct(id:int, db:Session = Depends(get_db)):
    
    db_product = db.query(database_model.Product).filter(database_model.Product.id == id).first()
    if db_product:
        db.delete(db_product)
        db.commit()
        return "Data Deleted Successfully"

    return "Error in Data Deletion"




#! Where i use curly brace after the mapping like "/deletedata/{id}" this where i take id from user.