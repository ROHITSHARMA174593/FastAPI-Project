from fastapi import FastAPI
from models import Product


app = FastAPI()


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


@app.get("/product")
def another():
    return products

#? Dynamic Get Mapping (Access by ID)
@app.get("/product/{id}")
def getterfunc(id:int):
    #? Check Mark of Data Retrieve or NOT
    for pr in products:
        if(pr.id == id):
            return products[id-1]   # because of handle the array indexing 
    return "No Data Found" 




#!  POST & PUT Requests are Working on PostMan and Thunder Client(VS Code Extension) 
#? POST Requests
@app.post("/create")
def create_product(prod: Product): # this is a Product class(from Model.py) where we define the structure of dataq so data is coming in this format using POSTMAN
    products.append(prod)
    return "Data Successfully Appending in Products Array"


#? PUT Request(Update Product)
@app.put("/update/{id}") 
def update_product(id:int, prod: Product):
    for i in range(len(products)):
        if products[i].id == id:
            products[i] = prod
            return "Product Updated Successfully"
        
    return "ID Not Found 404"



#? DELETE Request
@app.delete("/deletedata/{id}")
def delProduct(id:int):
    for i in range(len(products)):
        if products[i].id == id:
            del products[i]
            return "Data Deleted Successfully"

    return "Error in Data Deletion"




#! Where i use curly brace after the mapping like "/deletedata/{id}" this where i take id from user.