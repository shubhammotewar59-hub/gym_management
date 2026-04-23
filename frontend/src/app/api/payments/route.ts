import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
    try {
        const members = await prisma.member.findMany({
            include: { trainer: true, plan: true }
        });
        return NextResponse.json(members);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch members' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, age, gender, phone, trainerId, planId } = body;

        if (!name || !trainerId || !planId) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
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
        return NextResponse.json(member);
    } catch (error) {
        console.error('CREATE MEMBER ERROR:', error);
        return NextResponse.json({ error: 'Failed to create member' }, { status: 500 });
    }
}
