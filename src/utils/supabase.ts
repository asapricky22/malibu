/// <reference types="vite/client" />
// Supabase lightweight fetch utility to avoid heavy dependencies and potential vulnerabilities
import { Product, TourEvent } from '../types';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export async function fetchProductsFromSupabase(): Promise<Product[] | null> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    console.warn("Supabase credentials not configured in environment. Using fallback data.");
    return null;
  }

  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/products?select=*`, {
      method: 'GET',
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`Supabase request failed with status: ${response.status}`);
    }

    const data = await response.json();
    
    // Parse jsonb columns if they were returned as strings or raw objects
    return data.map((item: any) => ({
      ...item,
      details: typeof item.details === 'string' ? JSON.parse(item.details) : item.details,
      images: typeof item.images === 'string' ? JSON.parse(item.images) : item.images,
      sizes: typeof item.sizes === 'string' ? JSON.parse(item.sizes) : item.sizes,
    }));
  } catch (error) {
    console.error("Error fetching products from Supabase:", error);
    return null;
  }
}

export async function fetchEventsFromSupabase(): Promise<TourEvent[] | null> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    console.warn("Supabase credentials not configured in environment. Using fallback data.");
    return null;
  }

  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/events?select=*`, {
      method: 'GET',
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`Supabase request failed with status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching events from Supabase:", error);
    return null;
  }
}

export function resolveImageUrl(path: string): string {
  if (!path) return '';
  
  // If it's already a full URL, return it as is
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }

  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
  const bucketName = import.meta.env.VITE_SUPABASE_BUCKET || 'malibu';

  if (supabaseUrl) {
    // Clean the path to get the relative storage path
    // e.g. "/src/assets/images/brand/image00001.jpg" -> "brand/image00001.jpg"
    // e.g. "/src/assets/images/malibu_sunset_beach_1780414213122.png" -> "malibu_sunset_beach_1780414213122.png"
    let cleanPath = path;
    if (cleanPath.startsWith('/src/assets/images/')) {
      cleanPath = cleanPath.replace('/src/assets/images/', '');
    } else if (cleanPath.startsWith('src/assets/images/')) {
      cleanPath = cleanPath.replace('src/assets/images/', '');
    } else if (cleanPath.startsWith('/assets/images/')) {
      cleanPath = cleanPath.replace('/assets/images/', '');
    } else if (cleanPath.startsWith('/images/')) {
      cleanPath = cleanPath.replace('/images/', '');
    } else if (cleanPath.startsWith('images/')) {
      cleanPath = cleanPath.replace('images/', '');
    } else if (cleanPath.startsWith('/')) {
      cleanPath = cleanPath.substring(1);
    }

    return `${supabaseUrl}/storage/v1/object/public/${bucketName}/${cleanPath}`;
  }

  // If Supabase is not configured, return the path as is
  return path;
}

export async function addSubscriber(email: string): Promise<boolean> {
  // Also save to localStorage as backup/local testing
  try {
    const list = JSON.parse(localStorage.getItem('malibu_subscribers_list') || '[]');
    if (!list.includes(email)) {
      list.push(email);
      localStorage.setItem('malibu_subscribers_list', JSON.stringify(list));
    }
  } catch (e) {
    console.error(e);
  }

  const url = import.meta.env.VITE_SUPABASE_URL || '';
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

  if (!url || !key) return true;

  try {
    const response = await fetch(`${url}/rest/v1/subscribers`, {
      method: 'POST',
      headers: {
        'apikey': key,
        'Authorization': `Bearer ${key}`,
        'Content-Type': 'application/json',
        'Prefer': 'resolution=merge-duplicates'
      },
      body: JSON.stringify({ email })
    });
    return response.ok;
  } catch (error) {
    console.error("Error adding subscriber to Supabase:", error);
    return false;
  }
}

export async function fetchSubscribers(): Promise<string[]> {
  // Always load from localStorage first
  let localList: string[] = [];
  try {
    localList = JSON.parse(localStorage.getItem('malibu_subscribers_list') || '[]');
  } catch (e) {
    console.error(e);
  }

  const url = import.meta.env.VITE_SUPABASE_URL || '';
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

  if (!url || !key) {
    // Seed mockup data if empty to show something nice on the dashboard
    if (localList.length === 0) {
      localList = ['cliente1@foxywear.pt', 'josslyn.fan@gmail.com', 'suporte@foxywear.shop', 'benito.daluz@gmail.com', 'josslyn.shows@foxywear.pt'];
      localStorage.setItem('malibu_subscribers_list', JSON.stringify(localList));
    }
    return localList;
  }

  try {
    const response = await fetch(`${url}/rest/v1/subscribers?select=email`, {
      method: 'GET',
      headers: {
        'apikey': key,
        'Authorization': `Bearer ${key}`,
        'Content-Type': 'application/json'
      }
    });

    if (response.ok) {
      const data = await response.json();
      const dbEmails = data.map((item: any) => item.email);
      // Merge unique
      const merged = Array.from(new Set([...localList, ...dbEmails]));
      return merged;
    }
  } catch (error) {
    console.error("Error fetching subscribers from Supabase:", error);
  }

  return localList;
}

