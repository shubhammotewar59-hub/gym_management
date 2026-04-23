import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();

// HARDENED CORS: Explicitly allow billionaire dashboard operations
app.use(cors({
    origin: '*', // For development, allow everything. Change to specific domain in production.
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Dashboard specific info
app.get('/api/dashboard', async (req, res) => {
    try {
        console.log('SYNCING DASHBOARD TELEMETRY...');
        
        // REAL-TIME REVENUE CALCULATION: Sum(Active Member Plan Prices)
        const membersWithPlans = await prisma.member.findMany({
            include: { plan: true }
        });
        const grossVolume = membersWithPlans.reduce((acc, curr) => acc + (curr.plan?.price || 0), 0);

        // Heatmap Data
        const equipments = await prisma.equipment.findMany();
        const lockers = await prisma.lockerAssignment.findMany();

        // Get Top VIP Member 360 View
        const member = await prisma.member.findFirst({
            include: {
                trainer: true,
                dietPlans: true,
                workouts: true,
                lockerAssignment: true,
                plan: true
            }
        });

        res.json({ grossVolume, equipments, lockers, member });
    } catch (error) {
        console.error('DASHBOARD ERROR:', error);
        res.status(500).json({ error: String(error) });
    }
});

// MEMBERS
app.get('/api/members', async (req, res) => {
    try {
        const members = await prisma.member.findMany({
            include: { trainer: true, plan: true }
        });
        res.json(members);
    } catch (error) {
        res.status(500).json({ error: String(error) });
    }
});

app.post('/api/members', async (req, res) => {
    try {
        console.log('CREATE MEMBER REQUEST:', req.body);
        const { name, age, gender, phone, trainerId, planId } = req.body;
        
        if (!name || !trainerId || !planId) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const member = await prisma.member.create({
            data: { 
                name, 
                age: Number(age), 
                gender, 
                phone, 
                trainerId: Number(trainerId), 
                planId: Number(planId) 
            }
        });
        console.log('MEMBER CREATED SUCCESS:', member.id);
        res.json(member);
    } catch (error) {
        console.error('CREATE MEMBER ERROR:', error);
        res.status(500).json({ error: String(error) });
    }
});

app.put('/api/members/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { age, gender, phone } = req.body;
        const member = await prisma.member.update({
            where: { id },
            data: { age: Number(age), gender, phone }
        });
        res.json(member);
    } catch (error) {
        res.status(500).json({ error: String(error) });
    }
});

app.delete('/api/members/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        console.log('DELETE MEMBER REQUEST:', id);
        
        // Deleting the member (Relations like LockerAssignment, Payments etc will Cascade)
        await prisma.member.delete({ where: { id } });
        
        console.log('DELETE MEMBER SUCCESS:', id);
        res.json({ message: 'Deleted successfully' });
    } catch (error) {
        console.error('DELETE MEMBER ERROR:', error);
        res.status(500).json({ error: String(error) });
    }
});

// TRAINERS
app.get('/api/trainers', async (req, res) => {
    try {
        const trainers = await prisma.trainer.findMany();
        res.json(trainers);
    } catch (error) {
        res.status(500).json({ error: String(error) });
    }
});

app.post('/api/trainers', async (req, res) => {
    try {
        const { name, specialization } = req.body;
        const trainer = await prisma.trainer.create({ data: { name, specialization } });
        res.json(trainer);
    } catch (error) {
        res.status(500).json({ error: String(error) });
    }
});

// PLANS
app.get('/api/plans', async (req, res) => {
    try {
        const plans = await prisma.membershipPlan.findMany();
        res.json(plans);
    } catch (error) {
        res.status(500).json({ error: String(error) });
    }
});

app.post('/api/plans', async (req, res) => {
    try {
        const { name, duration, price } = req.body;
        const plan = await prisma.membershipPlan.create({ data: { name, duration: Number(duration), price: Number(price) } });
        res.json(plan);
    } catch (error) {
        res.status(500).json({ error: String(error) });
    }
});

// PAYMENTS
app.get('/api/payments', async (req, res) => {
    try {
        const payments = await prisma.payment.findMany({
            include: { member: true },
            orderBy: { paymentDate: 'desc' }
        });
        res.json(payments);
    } catch (error) {
        res.status(500).json({ error: String(error) });
    }
});

app.post('/api/payments', async (req, res) => {
    try {
        const { memberId, amount } = req.body;
        const payment = await prisma.payment.create({
            data: { memberId: Number(memberId), amount: Number(amount) }
        });
        res.json(payment);
    } catch (error) {
        res.status(500).json({ error: String(error) });
    }
});

// ATTENDANCE
app.get('/api/attendance', async (req, res) => {
    try {
        const records = await prisma.attendance.findMany({
            include: { member: true },
            orderBy: { checkInTime: 'desc' }
        });
        res.json(records);
    } catch (error) {
        res.status(500).json({ error: String(error) });
    }
});

app.post('/api/attendance', async (req, res) => {
    try {
        const { memberId } = req.body;
        const record = await prisma.attendance.create({
            data: { memberId: Number(memberId) }
        });
        res.json(record);
    } catch (error) {
        res.status(500).json({ error: String(error) });
    }
});

const PORT = 3001;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend server running on http://0.0.0.0:${PORT}`);
    console.log(`Billionaire Telemetry Active.`);
});
