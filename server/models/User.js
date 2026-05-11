import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

const emailRegex = /^\S+@\S+\.\S+$/;

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [emailRegex, 'Enter a valid email address']
    },
    password: {
      type: String,
      required: true,
      minlength: 6
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user'
    }
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false
    },
    versionKey: false,
    collection: 'users'
  }
);

const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

userSchema.pre('save', async function hashPasswordOnSave(next) {
  if (!this.isModified('password')) {
    next();
    return;
  }

  this.password = await hashPassword(this.password);
  next();
});

userSchema.pre('findOneAndUpdate', async function hashPasswordOnUpdate(next) {
  const update = this.getUpdate();
  const password = update?.password || update?.$set?.password;

  if (password) {
    const hashedPassword = await hashPassword(password);

    if (update.password) {
      update.password = hashedPassword;
    }

    if (update.$set?.password) {
      update.$set.password = hashedPassword;
    }
  }

  next();
});

userSchema.methods.matchPassword = function matchPassword(password) {
  return bcrypt.compare(password, this.password);
};

const User = mongoose.model('User', userSchema, 'users');

export default User;
