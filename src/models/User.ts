import mongoose, { Schema, Document } from "mongoose";

// All user roles
export type UserRole =
  | "admin"
  | "project_manager"
  | "site_engineer"
  | "finance_manager"
  | "contractor";

// User interface
export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  phone?: string;
  companyName?: string;
  isActive: boolean;
}

// User schema
const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    role: {
      type: String,
      enum: [
        "admin",
        "project_manager",
        "site_engineer",
        "finance_manager",
        "contractor",
      ],
      required: true,
    },

    phone: {
      type: String,
      trim: true,
    },

    companyName: {
      type: String,
      trim: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const User =
  mongoose.models.User ||
  mongoose.model<IUser>("User", UserSchema);

export default User;