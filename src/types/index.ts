/* =====================================================================
   TypeScript concepts used in this portfolio (very basic examples).
   Each block is marked with the concept it shows.
   ===================================================================== */

// 1) TYPES — basic type annotations
export const siteName: string = "Syed Bayzid";
export const yearsOfLearning: number = 2;
export const openToWork: boolean = true;

// 2) TYPE ALIAS — give a name to a type
export type ID = string | number; // (also a UNION)
export type Url = string;

// 3) LITERAL TYPES — only these exact values are allowed
export type ProjectStatus = "live" | "in-progress";
export type NavLabel = "Home" | "About" | "Skills" | "Projects" | "Services" | "Contact";

// 4) ENUM — a named group of constant values
export enum SkillCategory {
  Frontend = "Frontend",
  Backend = "Backend",
  Database = "Database",
  Tools = "Tools",
}

export enum SkillLevel {
  Beginner = 1,
  Intermediate = 2,
  Advanced = 3,
}

// 5) INTERFACE — describe the shape of an object
export interface Skill {
  id: ID;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
}

export interface ProjectLinks {
  live?: Url; // optional property (used with optional chaining later)
  github?: Url;
}

export interface Project {
  id: ID;
  title: string;
  description: string;
  tech: string[];
  status: ProjectStatus;
  featured: boolean;
  links?: ProjectLinks;
}

export interface Service {
  id: ID;
  title: string;
  description: string;
  icon: "code" | "layers" | "palette" | "smartphone"; // literal union
}

// 6) INTERFACE vs TYPE
//    - interface: can be extended with `extends` and re-opened (declaration merging)
//    - type: can describe unions, tuples, primitives, and combine with `&`
export interface Person {
  name: string;
  email: string;
}

export interface Developer extends Person {
  // interface extends interface
  role: string;
}

export type Timestamps = {
  createdAt: string;
  updatedAt?: string;
};

// 7) INTERSECTION — combine two types into one with `&`
export type WithTimestamps<T> = T & Timestamps;
export type ProjectRecord = WithTimestamps<Project>;

// 8) TUPLE — fixed length array with fixed types per position
export type Stat = [value: number, suffix: string, label: string];
export type SocialLink = [label: "LinkedIn" | "GitHub" | "Facebook", url: Url];

// 9) GENERICS — reusable types that work with any data type
export type ApiSuccess<T> = { ok: true; data: T };
export type ApiError = { ok: false; error: string };

// 10) UNION of objects — a response is either success OR error
export type ApiResponse<T> = ApiSuccess<T> | ApiError;

// Contact message types
export interface ContactInput {
  name: string;
  email: string;
  message: string;
}

export type ContactMessage = WithTimestamps<ContactInput & { id: ID }>;
