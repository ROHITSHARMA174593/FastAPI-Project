
#! pydantic is for data validation
from pydantic import BaseModel


class Product(BaseModel):
    id: int
    name: str
    description: str
    price : float
    quantity: int

#! If you pass the BaseModel in Product class as parameter than no need to make any constructor 
    # def __init__(self, id: int, name:str, desc: str, price:float, quantity: int):
    #     self.id = id
    #     self.name = name
    #     self.description = desc
    #     self.price = price
    #     self.quantity = quantity


