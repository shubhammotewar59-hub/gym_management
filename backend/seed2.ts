import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const equipmentCount = await prisma.equipment.count();
  const lockerCount = await prisma.lockerAssignment.count();
  const trainers = await prisma.trainer.findMany();
  const members = await prisma.member.findMany();

  console.log('Equipment Count:', equipmentCount);
  console.log('Locker Count:', lockerCount);
  console.log('Trainers:', trainers.length);
  console.log('Members:', members.length);

  if (equipmentCount === 0 && trainers.length > 0) {
    console.log('Seeding Equipment...');
    await prisma.equipment.createMany({
      data: [
        { name: 'Treadmill X-500', status: 'ACTIVE', maintainedById: trainers[0].id },
        { name: 'Peloton Bike+', status: 'ACTIVE', maintainedById: trainers[0].id },
        { name: 'Hammer Strength Bench', status: 'ACTIVE', maintainedById: trainers[0].id },
        { name: 'Squat Rack 01', status: 'ACTIVE', maintainedById: trainers[0].id },
        { name: 'Rowing Machine', status: 'INACTIVE', maintainedById: trainers[0].id },
        { name: 'Dumbbell Set (50kg)', status: 'ACTIVE', maintainedById: trainers[0].id },
        { name: 'Cable Crossover', status: 'ACTIVE', maintainedById: trainers[0].id },
        { name: 'Leg Press Pro', status: 'ACTIVE', maintainedById: trainers[0].id },
      ]
    });
  }

  if (lockerCount < 5 && members.length > 0) {
    console.log('Seeding Lockers...');
    // Clear and re-seed for visual effect if low
    for(let i=0; i<15; i++) {
        const lockerNum = 101 + i;
        const memberId = members[i % members.length].id;
        await prisma.lockerAssignment.upsert({
            where: { lockerNumber: lockerNum },
            update: { memberId },
            create: { lockerNumber: lockerNum, memberId, status: 'SECURED' }
        }).catch(() => {}); // Ignore collisions
    }
  }
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
