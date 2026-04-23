import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
    try {
        console.log('SYNCING DASHBOARD TELEMETRY (SERVERLESS)...');
        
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

        return NextResponse.json({ grossVolume, equipments, lockers, member });
    } catch (error) {
        console.error('DASHBOARD API ERROR:', error);
        return NextResponse.json({ error: 'Failed to fetch dashboard' }, { status: 500 });
    }
}
