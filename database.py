from sqlalchemy.orm import sessionmaker
from sqlalchemy import create_engine

#? explain after // --> postgres = username, : -> just for syntax,  10134369->password of postgres , @ -> just for differentiation, localhost:5432-> local server of postgres with port number, || /fastapilearning -> database name that is already exist in pdadmin4
DB_URL = "postgresql://postgres:10134369@localhost:5432/fastapilearning"

engine = create_engine(DB_URL)
session = sessionmaker(autocommit=False, autoflush=False, bind=engine)

