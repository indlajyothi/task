from database import connect_database, get_database

if connect_database():
    database = get_database()

    print("Available collections:")
    print(database.list_collection_names())

    print("WorkSim AI database test completed!")
else:
    print("Please check your MongoDB Atlas connection settings.")