import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  wishlist: [
    {
      type: String,
      trim: true,
    }
  ]
}, {
  timestamps: true
});

const Users = mongoose.model("User", userSchema);
export default Users;
