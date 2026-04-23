import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
    try {
        const records = await prisma.attendance.findMany({
            include: { member: { include: { trainer: true } } },
            orderBy: { checkInTime: 'desc' }
        });
        return NextResponse.json(records);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch attendance' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const { memberId } = await req.json();
        const record = await prisma.attendance.create({
            data: { memberId: Number(memberId) }
        });
        return NextResponse.json(record);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to record attendance' }, { status: 500 });
    }
}
