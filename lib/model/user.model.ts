import mongoose, { Schema, model, models } from 'mongoose';

// 1. User Schema (for Authentication)
const UserSchema = new Schema(
  {
    name: { 
      type: String, 
      required: [true, 'Name is required'] 
    },
    email: { 
      type: String, 
      required: [true, 'Email is required'], 
      unique: true,
      lowercase: true 
    },
    password: { 
      type: String, 
      required: [true, 'Password is required'],
      select: false // Security: By default password query mein nahi aayega
    },
  },
  { timestamps: true } // createdAt aur updatedAt automatically handle honge
);

// 2. Task Schema (Sample Entity for CRUD)
const TaskSchema = new Schema(
  {
    userId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'User', 
      required: true 
    },
    title: { 
      type: String, 
      required: [true, 'Task title is required'],
      trim: true 
    },
    status: { 
      type: String, 
      enum: ['pending', 'completed'], 
      default: 'pending' 
    },
  },
  { timestamps: true }
);

// Next.js fix: Pehle se bane hue models ko check karna (Hot Reloading issue prevent karne ke liye)
export const User = models.User || model('User', UserSchema);
export const Task = models.Task || model('Task', TaskSchema);