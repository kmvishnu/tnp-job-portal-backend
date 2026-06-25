import prisma from '../config/db';

export const checkExistingApplication = async (userId: string, jobId: string) => {
  return await prisma.application.findFirst({
    where: {
      userId,
      jobId,
    },
  });
};

export const createApplication = async (userId: string, jobId: string) => {
  return await prisma.application.create({
    data: {
      userId,
      jobId,
    },
    include: {
      job: {
        select: {
          title: true,
          category: true,
          salary: true,
        },
      },
    },
  });
};
