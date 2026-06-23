import prisma from '../config/db';
import { AppError } from '../utils/errors';

export const createJob = async (data: any, postedById: string) => {
  const { title, description, category, experienceLevel, salary } = data;

  if (!title || !description || !category || !experienceLevel || salary === undefined) {
    throw new AppError('Title, description, category, experienceLevel, and salary are required', 400);
  }

  const parsedSalary = parseInt(salary, 10);
  if (isNaN(parsedSalary) || parsedSalary < 0) {
    throw new AppError('Salary must be a positive integer', 400);
  }

  return await prisma.job.create({
    data: {
      title,
      description,
      category,
      experienceLevel,
      salary: parsedSalary,
      postedById,
    },
    include: {
      postedBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
};

export const updateJob = async (id: string, data: any) => {
  const { title, description, category, experienceLevel, salary } = data;

  const existingJob = await prisma.job.findUnique({
    where: { id },
  });

  if (!existingJob) {
    throw new AppError('Job not found', 404);
  }

  const updateData: any = {};

  if (title !== undefined) updateData.title = title;
  if (description !== undefined) updateData.description = description;
  if (category !== undefined) updateData.category = category;
  if (experienceLevel !== undefined) updateData.experienceLevel = experienceLevel;

  if (salary !== undefined) {
    const parsedSalary = parseInt(salary, 10);
    if (isNaN(parsedSalary) || parsedSalary < 0) {
      throw new AppError('Salary must be a positive integer', 400);
    }
    updateData.salary = parsedSalary;
  }

  return await prisma.job.update({
    where: { id },
    data: updateData,
    include: {
      postedBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
};

export const deleteJob = async (id: string) => {
  const existingJob = await prisma.job.findUnique({
    where: { id },
  });

  if (!existingJob) {
    throw new AppError('Job not found', 404);
  }

  await prisma.job.delete({
    where: { id },
  });

  return true;
};

export const getJobs = async (query: any) => {
  const { category, experienceLevel, page, limit } = query;

  const parsedPage = parseInt(page as string, 10) || 1;
  const parsedLimit = parseInt(limit as string, 10) || 10;
  
  const skip = (parsedPage - 1) * parsedLimit;
  const take = parsedLimit;

  const where: any = {};
  if (category) {
    where.category = {
      equals: category as string,
      mode: 'insensitive',
    };
  }
  if (experienceLevel) {
    where.experienceLevel = {
      equals: experienceLevel as string,
      mode: 'insensitive',
    };
  }

  const totalCount = await prisma.job.count({ where });

  const jobs = await prisma.job.findMany({
    where,
    skip,
    take,
    orderBy: {
      createdAt: 'desc',
    },
    include: {
      postedBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  const totalPages = Math.ceil(totalCount / parsedLimit);

  return {
    jobs,
    metadata: {
      totalCount,
      totalPages,
      currentPage: parsedPage,
      limit: parsedLimit,
    },
  };
};
