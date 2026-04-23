import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
    try {
        const payments = await prisma.payment.findMany({
            include: { member: true },
            orderBy: { paymentDate: 'desc' }
        });
        return NextResponse.json(payments);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch payments' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const { memberId, amount } = await req.json();
        const payment = await prisma.payment.create({
            data: { memberId: Number(memberId), amount: Number(amount) }
        });
        return NextResponse.json(payment);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to record payment' }, { status: 500 });
    }
}
