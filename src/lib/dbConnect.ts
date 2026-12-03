import mongoose from "mongoose";

//checking first
type ConnectionObject = {
  isConnected?: number;
};

const connection: ConnectionObject = {};

//db connect return a promise, inside value (void: I dont care)
async function dbConnect(): Promise<void> {
  //NEXTJS works on edge time so for every request db will connect again n again & here we are checking for Is the DB already connected or not
  if (connection.isConnected) {
    console.log("Database Already Connected");
    return;
  }
  try {
    const db = await mongoose.connect(process.env.MONGODB_URI || "", {});
    // console.log(db);

    connection.isConnected = db.connections[0].readyState; //Is the connection is fully ready
    // console.log(db.connections);

    console.log("DB Connected Successfully");
  } catch (error) {
    console.log("DB connection failed", error);
    process.exit(1);
  }
}

export default dbConnect;
