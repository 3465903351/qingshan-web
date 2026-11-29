// Public, read-only queries. Used by pages and /api/public.
import { cache } from 'react';
import { db } from './db';
import { WORK_CATEGORIES } from './options';

const bySort = [{ sortOrder: 'asc' as const }, { id: 'asc' as const }];

export type Education = {
  school: string;
  department: string;
  degree: string;
  startDate: string;
  endDate: string;
  bullets: string[];
};

export type Experience = {
  organization: string;
  role: string;
  startDate: string;
  endDate: string;
  bullets: string[];
};

export const getSiteConfig = cache(async () => {
  const config = await db.siteConfig.findUnique({ where: { id: 1 } });
  if (!config) throw new Error('資料庫尚未初始化，請執行 npm run db:seed');
  return config;
});

export async function getAbout() {
  const about = await db.about.findUnique({ where: { id: 1 } });
  return {
    bio: about?.bio ?? '',
    education: (about?.education ?? []) as unknown as Education[],
    experience: (about?.experience ?? []) as unknown as Experience[],
  };
}

export const getContactInfo = () => db.contactInfo.findUnique({ where: { id: 1 } });

export const isWorkCategory = (value: unknown): value is (typeof WORK_CATEGORIES)[number] =>
  WORK_CATEGORIES.includes(value as (typeof WORK_CATEGORIES)[number]);

export const getWorks = (category?: string) =>
  db.work.findMany({ where: isWorkCategory(category) ? { category } : undefined, orderBy: bySort });

export const getFeaturedWorks = () => db.work.findMany({ where: { featured: true }, orderBy: bySort, take: 3 });

export const getCapabilities = () =>
  db.skillCategory.findMany({ orderBy: bySort, include: { skills: { orderBy: bySort } } });

export const getCertifications = () => db.certification.findMany({ orderBy: bySort });
