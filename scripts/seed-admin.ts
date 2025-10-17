import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  try {
    // Check if admin already exists
    const existingAdmin = await prisma.admin.findFirst({
      where: { email: 'admin@cavrixcore.com' }
    })

    if (existingAdmin) {
      console.log('Admin user already exists')
      return
    }

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 12)

    const admin = await prisma.admin.create({
      data: {
        email: 'admin@cavrixcore.com',
        password: hashedPassword,
        name: 'Admin User',
        role: 'admin',
      },
    })

    console.log('Admin user created successfully:', admin.email)
    console.log('Login credentials:')
    console.log('Email: admin@cavrixcore.com')
    console.log('Password: admin123')
  } catch (error) {
    console.error('Error creating admin user:', error)
  } finally {
    await prisma.$disconnect()
  }
}

main()