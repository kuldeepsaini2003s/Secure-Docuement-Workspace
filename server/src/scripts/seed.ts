import { connectDB, disconnectDB } from "../config/db.js";
import { User } from "../modules/users/user.model.js";
import bcrypt from "bcryptjs";

const users = [
  { name: "Alice", email: "alice@gmail.com", password: "password123", role: "admin" },
  { name: "Bob", email: "bob@gmail.com", password: "password123", role: "editor" },
  { name: "Charlie", email: "charlie@gmail.com", password: "password123", role: "editor" },
  { name: "David", email: "david@gmail.com", password: "password123", role: "viewer" },
];

const seed = async () => {
  await connectDB();
  for (const user of users) {
    const password = await bcrypt.hash(user.password, 10);
    await User.updateOne(
      { email: user.email },
      { $set: { name: user.name, password, role: user.role } },
      { upsert: true }
    );
  }
  console.log("Seeded demo users");
  await disconnectDB();
};

seed().catch((error) => {
  console.log("Error while seeding", error);
  process.exit(1);
});
