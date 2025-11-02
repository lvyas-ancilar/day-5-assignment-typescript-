# DB Instructions 
## for db i have setup mongo db (a no-sql database) using mongoose package 

# Endpoints 
## '/' get endpoint for testing 
## '/users endpoint for adding user to db 
## '/users/:id' endpoint for updating the specific user
## '/users/:id' ednpoint for deleting the specfic user



# workflow 
## users hits any ednpoint , it triggers routes defined in routes folder,  it goes into controllers , in controller the service method is called , the service methods calls the database methods which are there in database folder 

