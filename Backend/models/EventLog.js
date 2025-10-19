import mongoose from 'mongoose';
const eventLogSchema = new mongoose.Schema({
    action: String,
    user: String,
    timestamp: { type: Date, default: Date.now },
    details: Object
});
export default mongoose.model('EventLog', eventLogSchema);