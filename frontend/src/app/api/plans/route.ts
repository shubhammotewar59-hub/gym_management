import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id: rawId } = await params;
        const id = Number(rawId);
        const { age, gender, phone } = await req.json();
        const member = await prisma.member.update({
            where: { id },
            data: { age: Number(age), gender, phone }
        });
        return NextResponse.json(member);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update member' }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id: rawId } = await params;
        const id = Number(rawId);
        await prisma.member.delete({ where: { id } });
        return NextResponse.json({ message: 'Deleted successfully' });
    } catch (error) {
        console.error('DELETE MEMBER ERROR:', error);
        return NextResponse.json({ error: 'Failed to delete member' }, { status: 500 });
    }
}
