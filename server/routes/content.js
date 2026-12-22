import { Router } from 'express';
import {
  ABOUT_CONTENT,
  BRAND,
  CONTACT_CONTENT,
  SERVICES,
  SOLUTIONS,
} from '../../src/data/content.js';
import { supabase } from '../supabase.js';

export const contentRouter = Router();

const mapServiceRow = (row) => ({
  id: row.slug,
  index: row.display_index,
  icon: row.icon,
  category: row.category,
  title: row.title,
  description: row.description,
  fullDescription: row.full_description,
  highlights: Array.isArray(row.highlights) ? row.highlights : [],
  inquirySubject: row.inquiry_subject,
  note: row.note,
});

const mapSolutionRow = (row) => ({
  id: row.slug,
  category: row.category,
  title: row.title,
  description: row.description,
  fullDescription: row.full_description,
  highlights: Array.isArray(row.highlights) ? row.highlights : [],
  imageKey: row.image_key,
  imageAlt: row.image_alt,
  inquirySubject: row.inquiry_subject,
  note: row.note,
});

contentRouter.get('/', async (_req, res) => {
  let services = SERVICES;
  let solutions = SOLUTIONS;
  let source = 'static_content';

  if (supabase) {
    try {
      const [servicesRes, solutionsRes] = await Promise.all([
        supabase
          .from('services')
          .select('*')
          .eq('is_active', true)
          .order('sort_order', { ascending: true }),
        supabase
          .from('solutions')
          .select('*')
          .eq('is_active', true)
          .order('sort_order', { ascending: true }),
      ]);

      if (!servicesRes.error && servicesRes.data?.length) {
        services = servicesRes.data.map(mapServiceRow);
        source = 'supabase';
      }
      if (!solutionsRes.error && solutionsRes.data?.length) {
        solutions = solutionsRes.data.map(mapSolutionRow);
        source = 'supabase';
      }
    } catch (error) {
      console.error('[content] Failed to load from Supabase, using static fallback:', error.message);
    }
  }

  res.json({
    source,
    brand: BRAND,
    about: ABOUT_CONTENT,
    services,
    solutions,
    contact: {
      address: CONTACT_CONTENT.address,
      secondaryAddress: CONTACT_CONTENT.secondaryAddress,
      email: CONTACT_CONTENT.email,
      phones: CONTACT_CONTENT.phones,
      supportPhone: CONTACT_CONTENT.supportPhone,
    },
  });
});
