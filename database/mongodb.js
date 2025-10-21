import mongoose from 'mongoose';
import {DB_URI, NODE_ENV} from '../config/env.js'


if(!DB_URI){
    throw new Error('please define the mongodb URI inside .env<development/production>.local');
}
//when using password which contains reserved symbols like *, @, encoding password is needed
const connectToDB = async () => {
    try{
        await mongoose.connect(DB_URI);
        console.log(`Connected to DB in ${NODE_ENV} mode`);
    } catch (error) {
        console.error('message: ', error)
        process.exit(1);
    }
}

export default connectToDB;