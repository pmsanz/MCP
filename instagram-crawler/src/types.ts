/**
 * Types for Instagram crawler
 */

export interface CrawlerConfig {
  headless: boolean;
  timeout: number;
  userAgent?: string;
}

export interface InstagramPost {
  postUrl: string;
  caption?: string;
  timestamp?: Date;
  likes?: number;
  comments?: number;
}

export interface InstagramProfile {
  username: string;
  fullName?: string;
  bio?: string;
  followers?: number;
  following?: number;
  posts?: number;
}
