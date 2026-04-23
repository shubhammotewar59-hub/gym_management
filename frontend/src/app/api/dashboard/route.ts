import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
    try {
        const plans = await prisma.membershipPlan.findMany();
        return NextResponse.json(plans);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch plans' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const { name, duration, price } = await req.json();
        const plan = await prisma.membershipPlan.create({
            data: { name, duration: Number(duration), price: Number(price) }
        });
        return NextResponse.json(plan);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create plan' }, { status: 500 });
    }
}
