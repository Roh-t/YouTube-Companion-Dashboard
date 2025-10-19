import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
    googleId: String,
    accessToken: String,
    refreshToken: String,
    name: String,
    email: String
});
export default mongoose.model('User', userSchema);