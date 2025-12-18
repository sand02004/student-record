import { UserInterface } from "../types";
import { UserModal } from "../models";
import { database, writeFile } from "../models";
import { hashPassword } from "../utils";

export class UserService {
  userExists = async (email: string): Promise<boolean> => {
    try {
      // Try MongoDB first
      const userExist = await UserModal.exists({
        email: email,
      });
      return !!userExist;
    } catch {
      // Fallback to JSON database
      const db = JSON.parse(database());
      const users = db.users || [];
      return users.some((u: any) => u.email === email);
    }
  };

  createUser = async (user: UserInterface) => {
    try {
      // Try MongoDB first
      const newUser = await UserModal.create({
        ...user,
      });
      await newUser.save();

      return {
        ...newUser,
        password: undefined,
      };
    } catch {
      // Fallback to JSON database
      const db = JSON.parse(database());
      if (!db.users) db.users = [];
      
      const newUser = {
        id: (db.users.length + 1).toString(),
        ...user,
        createdAt: new Date(),
      };
      db.users.push(newUser);
      writeFile(db);

      return {
        ...newUser,
        password: undefined,
      };
    }
  };

  getAllUsers = async () => {
    try {
      // Try MongoDB first
      const alluser = await UserModal.find().select("-password").exec();
      return alluser;
    } catch {
      // Fallback to JSON database
      const db = JSON.parse(database());
      const users = db.users || [];
      return users.map((u: any) => ({ ...u, password: undefined }));
    }
  };

  async getUser({ email }: { email: string }) {
    try {
      // Try MongoDB first
      return await UserModal.findOne({
        email,
      });
    } catch {
      // Fallback to JSON database
      const db = JSON.parse(database());
      const users = db.users || [];
      return users.find((u: any) => u.email === email);
    }
  }

  async getUserById(id: string) {
    try {
      // Try MongoDB first
      return await UserModal.findById(id);
    } catch {
      // Fallback to JSON database
      const db = JSON.parse(database());
      const users = db.users || [];
      return users.find((u: any) => u.id === id);
    }
  }
}
