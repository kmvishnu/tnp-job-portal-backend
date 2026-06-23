const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Hash password
  const hashedPassword = await bcrypt.hash('password123', 10);

  // Upsert Admin
  const admin = await prisma.user.upsert({
    where: { email: 'admin@tnp.com' },
    update: {
      password: hashedPassword,
    },
    create: {
      email: 'admin@tnp.com',
      name: 'Default Admin',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });
  console.log('Admin user seeded:', admin.email);

  // Upsert Regular User
  const user = await prisma.user.upsert({
    where: { email: 'user@tnp.com' },
    update: {
      password: hashedPassword,
    },
    create: {
      email: 'user@tnp.com',
      name: 'Default User',
      password: hashedPassword,
      role: 'USER',
    },
  });
  console.log('Regular user seeded:', user.email);

  // Delete existing jobs posted by Admin to ensure clean seeding
  await prisma.job.deleteMany({
    where: { postedById: admin.id }
  });

  // 6 Sample Jobs pre-assigned to Admin
  const sampleJobs = [
    {
      title: 'Frontend Developer',
      description: 'Build modern user interfaces with React, Tailwind CSS, and Redux.',
      category: 'Frontend',
      experienceLevel: 'Entry Level',
      salary: 60000,
      postedById: admin.id,
    },
    {
      title: 'Senior React Engineer',
      description: 'Lead the frontend development team and design reusable UI component architectures.',
      category: 'Frontend',
      experienceLevel: 'Senior',
      salary: 120000,
      postedById: admin.id,
    },
    {
      title: 'Backend Developer (Node.js/TypeScript)',
      description: 'Design and develop scalable RESTful APIs using Express, TypeScript, and Prisma.',
      category: 'Backend',
      experienceLevel: 'Mid Level',
      salary: 85000,
      postedById: admin.id,
    },
    {
      title: 'Database Administrator',
      description: 'Optimize PostgreSQL queries, design schemas, and manage database connection pooling.',
      category: 'Database',
      experienceLevel: 'Mid Level',
      salary: 90000,
      postedById: admin.id,
    },
    {
      title: 'DevOps Engineer',
      description: 'Manage AWS infrastructure, set up CI/CD pipelines, and configure Docker containers.',
      category: 'DevOps',
      experienceLevel: 'Senior',
      salary: 130000,
      postedById: admin.id,
    },
    {
      title: 'Full Stack Engineer',
      description: 'Work on end-to-end features using React, Node.js, and PostgreSQL.',
      category: 'Fullstack',
      experienceLevel: 'Mid Level',
      salary: 100000,
      postedById: admin.id,
    },
  ];

  for (const job of sampleJobs) {
    await prisma.job.create({
      data: job,
    });
  }

  console.log('6 Sample Jobs seeded.');
  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
