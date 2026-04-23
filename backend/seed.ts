import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  // CLEANUP
  await prisma.feedback.deleteMany()
  await prisma.equipment.deleteMany()
  await prisma.workout.deleteMany()
  await prisma.dietPlan.deleteMany()
  await prisma.lockerAssignment.deleteMany()
  await prisma.attendance.deleteMany()
  await prisma.payment.deleteMany()
  await prisma.member.deleteMany()
  await prisma.membershipPlan.deleteMany()
  await prisma.trainer.deleteMany()

  // TRAINERS
  const amit = await prisma.trainer.create({
    data: { name: 'Amit Sharma', specialization: 'Neuro-Muscular Training' }
  })
  const sarah = await prisma.trainer.create({
    data: { name: 'Sarah Connor', specialization: 'Elite Hypertrophy' }
  })

  // PLANS
  const billionaire = await prisma.membershipPlan.create({
    data: { name: 'Billionaire Tier', duration: 12, price: 50000 }
  })
  const gold = await prisma.membershipPlan.create({
    data: { name: 'Gold', duration: 12, price: 5000 }
  })

  // MEMBERS
  const shubham = await prisma.member.create({
    data: { 
      name: 'Shubham K.', 
      age: 22, 
      gender: 'Male', 
      phone: '7028346194', 
      trainerId: sarah.id, 
      planId: billionaire.id 
    }
  })

  // LOCKER ASSIGNMENT
  await prisma.lockerAssignment.create({
    data: { lockerNumber: 101, memberId: shubham.id, status: 'SECURED' }
  })

  // EQUIPMENT
  const equipmentNames = [
    'Titanium Squat Rack Alpha', 'Hyperbaric Olympic Bar', 'Zero-Gravity Treadmill',
    'Iso-Lateral Chest Press', 'Precision Leg Extension', 'Vertical Traction Pro'
  ]
  for (const name of equipmentNames) {
    await prisma.equipment.create({
      data: { name, status: 'ACTIVE', maintainedById: amit.id }
    })
  }

  // DIET PLAN
  await prisma.dietPlan.create({
    data: { 
      memberId: shubham.id, 
      trainerId: sarah.id, 
      calories: 3200, 
      type: 'Ketogenic Lean Matrix' 
    }
  })

  // WORKOUT
  await prisma.workout.create({
    data: { 
      memberId: shubham.id, 
      trainerId: sarah.id, 
      muscleGroup: 'Compound Hypertrophy' 
    }
  })

  // PAYMENT
  await prisma.payment.create({
    data: { memberId: shubham.id, amount: 50000 }
  })

  // FEEDBACK
  await prisma.feedback.create({
    data: { 
      memberId: shubham.id, 
      trainerId: sarah.id, 
      rating: 5, 
      comments: 'Elite level instruction.' 
    }
  })

  console.log('Billionaire-tech Seed successful')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
