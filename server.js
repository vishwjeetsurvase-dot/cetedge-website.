// STEP 1 — add at the very top with other requires
const mongoose = require('mongoose');

// STEP 2 — add right after all require() lines
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.log('❌ DB Error:', err));

// STEP 3 — User model (replaces the const users = [] array)
const UserSchema = new mongoose.Schema({
  name:          String,
  email:         { type: String, unique: true },
  mobile:        { type: String, unique: true },
  password:      String,
  package:       { type: String, default: null },
  packageExpiry: Date,
  createdAt:     { type: Date, default: Date.now }
});
const User = mongoose.model('User', UserSchema);

// STEP 4 — delete or comment out this old line:
// const users = [];   ← remove this
