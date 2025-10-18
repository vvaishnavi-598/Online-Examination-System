const mongoose = require('mongoose');
const User = require('../models/User');
const dotenv = require('dotenv');

dotenv.config();

const initDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Check if admin user exists
        const adminExists = await User.findOne({ role: 'admin' });
        if (!adminExists) {
            const adminUser = new User({
                name: 'Administrator',
                email: 'admin@eduexampro.com',
                password: 'admin123',
                role: 'admin'
            });

            await adminUser.save();
            console.log('Admin user created:');
            console.log('Email: admin@eduexampro.com');
            console.log('Password: admin123');
        } else {
            console.log('Admin user already exists');
        }

        // Create some sample exams if none exist
        const Exam = require('../models/Exam');
        const examCount = await Exam.countDocuments();
        
        if (examCount === 0) {
            const sampleExams = [
                {
                name: "Mathematics Practice Test",
                description: "Basic mathematics concepts assessment",
                duration: 45,
                questions: [
                    {
                    text: "What is the value of π (pi) rounded to two decimal places?",
                    options: ["3.14", "3.16", "3.12", "3.18"],
                    correct: 0,
                    marks: 1
                    },
                    {
                    text: "Which of the following is a prime number?",
                    options: ["1", "4", "9", "17"],
                    correct: 3,
                    marks: 1
                    },
                    {
                    text: "What is the square root of 144?",
                    options: ["10", "11", "12", "13"],
                    correct: 2,
                    marks: 1
                    },
                    {
                    text: "Solve for x: 2x + 5 = 15",
                    options: ["5", "10", "7.5", "2.5"],
                    correct: 0,
                    marks: 1
                    },
                    {
                    text: "What is the area of a circle with radius 7?",
                    options: ["49π", "14π", "28π", "7π"],
                    correct: 0,
                    marks: 1
                    }
                ],
                totalQuestions: 5,
                totalMarks: 5,
                status: "active",
                instructions: "Answer all questions. Each question carries 1 mark.",
                passingMarks: 3,
                createdBy: adminExists ? adminExists._id : new mongoose.Types.ObjectId()
                },
                {
                name: "Science Quiz",
                description: "General science knowledge test",
                duration: 30,
                questions: [
                    {
                    text: "What is the chemical symbol for gold?",
                    options: ["Go", "Gd", "Au", "Ag"],
                    correct: 2,
                    marks: 1
                    },
                    {
                    text: "Which planet is known as the Red Planet?",
                    options: ["Venus", "Mars", "Jupiter", "Saturn"],
                    correct: 1,
                    marks: 1
                    },
                    {
                    text: "What is the hardest natural substance on Earth?",
                    options: ["Gold", "Iron", "Diamond", "Platinum"],
                    correct: 2,
                    marks: 1
                    },
                    {
                    text: "What is the main gas found in the Earth's atmosphere?",
                    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
                    correct: 2,
                    marks: 1
                    },
                    {
                    text: "What is the speed of light?",
                    options: ["299,792,458 m/s", "150,000,000 m/s", "1,080,000,000 km/h", "300,000 km/s"],
                    correct: 0,
                    marks: 1
                    }
                ],
                totalQuestions: 5,
                totalMarks: 5,
                status: "active",
                instructions: "Answer all questions. Each question carries 1 mark.",
                passingMarks: 3,
                createdBy: adminExists ? adminExists._id : new mongoose.Types.ObjectId()
                }
            ];

            await Exam.insertMany(sampleExams);
            console.log('Sample exams created');
        }

        console.log('Database initialization completed');
        process.exit(0);
    } catch (error) {
        console.error('Database initialization failed:', error);
        process.exit(1);
    }
};

initDatabase();