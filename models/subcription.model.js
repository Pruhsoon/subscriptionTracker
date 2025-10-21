import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true, 'subcription name is required'],
        trim: true,
        minlength: 2,
        maxlength: 100,
    },
    price:{
        type: Number,
        required: [true, 'subcription price is required'],
        min: [0, 'price must be greater than 0']
    },
    currency:{
        type: String,
        enum: ['EUR', 'USD'],
        default: 'USD'
    },
    frequency:{
        type: String,
        enum: ['daily', 'weekly', 'monthly', 'yearly']
    },
    category:{
        type: String,
        enum: ['sports', 'news', 'entertainment', 'lifestyle', 'technology', 'finance', 'politics'],
        required: [true, 'subcription name is required'],
    },
    paymentMethod:{
        type: String,
        required: true,
        trim: true,
    },
    status:{
        type: String,
        enum: ['active', 'cancelled', 'expired'],
        default: 'active'
    },
    startDate:{
        type: Date,
        required: true,
        validate: {
            validator: (value) => value <= new Date(),
            message: 'Invalid Date',
        }
    },
    renewalDate: {
        type: Date,
        validate: {
            validator: function (value) {
                return value > this.startDate;
            },
            message: 'Invalid Date',
        }
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true,
    }

}, {timestamps: true});
//auto-calculate renewal date missing
subscriptionSchema.pre('save', function (next) {
    if(!this.renewalDate){
        const renewalPeriod = {
            daily: 1,
            weekly: 7,
            monthly: 30,
            yearly: 365,
        }
        this.renewalDate = new Date(this.startDate);
        this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriod[this.frequency]);
    }

    if(this.renewalDate < new Date()) {
        this.status = 'expired';
    }
    next();
})
// create a subscription -> middleware (check renewalDate) -> middlware(check for errors) ->next ->
const Subscription = mongoose.model('Subscription', subscriptionSchema);

export default Subscription;