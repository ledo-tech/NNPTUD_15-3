let mongoose = require('mongoose');
let userSchema = new mongoose.Schema({
    userName: {
        type: String,
        unique: true,
        required: true
    },
    fullName: {
        type: String,
        default: ""
    },
    email: {
        type: String,
        unique: true,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
    avatarUrl: {
        type: String,
        default: "https://i.sstatic.net/l60Hf.png&quot"
    },
    status: {
        type: boolean,
        default: false
    },

    loginCount: {
        type: Number,
        default: 0,
        min: 0
    },
    role: {
        type: mongoose.Types.ObjectId,
        ref: 'role',
        required: true
    },
    isDeleted: {
        type: Boolean,
        default: false
    }

},
    {
        timestamps: true
    });

module.exports = new mongoose.model('user', userSchema);
