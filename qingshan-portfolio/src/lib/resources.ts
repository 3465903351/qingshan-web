import { db } from './db';
import type { ResourceName, SingletonName } from './fields';

type Row = Record<string, unknown>;

/** Narrow view of the Prisma delegates; input is already validated by schemaFor(). */
type Delegate = {
  findMany(args: object): Promise<Row[]>;
  create(args: { data: Row }): Promise<Row>;
  update(args: { where: { id: number }; data: Row }): Promise<Row>;
  delete(args: { where: { id: number } }): Promise<Row>;
};

const delegates = {
  works: db.work,
  'skill-categories': db.skillCategory,
  skills: db.skill,
  certifications: db.certification,
} as unknown as Record<ResourceName, Delegate>;

export const delegateFor = (name: ResourceName) => delegates[name];

export const listResource = (name: ResourceName) =>
  delegates[name].findMany({ orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }] });

export async function reorderResource(name: ResourceName, ids: number[]) {
  await db.$transaction(
    ids.map((id, sortOrder) => {
      const args = { where: { id }, data: { sortOrder } };
      switch (name) {
        case 'works':
          return db.work.update(args);
        case 'skill-categories':
          return db.skillCategory.update(args);
        case 'skills':
          return db.skill.update(args);
        case 'certifications':
          return db.certification.update(args);
      }
    }),
  );
}

type Singleton = {
  findUnique(args: { where: { id: number } }): Promise<Row | null>;
  upsert(args: { where: { id: number }; create: Row; update: Row }): Promise<Row>;
};

const singletons = {
  'site-config': db.siteConfig,
  about: db.about,
  'contact-info': db.contactInfo,
} as unknown as Record<SingletonName, Singleton>;

export const getSingleton = (name: SingletonName) => singletons[name].findUnique({ where: { id: 1 } });

export const saveSingleton = (name: SingletonName, data: Row) =>
  singletons[name].upsert({ where: { id: 1 }, create: { ...data, id: 1 }, update: data });
