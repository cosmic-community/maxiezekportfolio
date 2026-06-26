import { createBucketClient } from '@cosmicjs/sdk'
import { hasStatus, type SiteSettings, type AboutSection, type Service, type Benefit, type ProcessStep } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return '';
  if (typeof field === 'string') return field;
  if (typeof field === 'number' || typeof field === 'boolean') return String(field);
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value);
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key);
  }
  return '';
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'site-settings' })
      .depth(1)
    return response.object as SiteSettings
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch site settings')
  }
}

export async function getAboutSection(): Promise<AboutSection | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'about-section' })
      .depth(1)
    return response.object as AboutSection
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch about section')
  }
}

export async function getServices(): Promise<Service[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'services' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    const services = response.objects as Service[]
    return services.sort((a, b) => (a.metadata?.order || 0) - (b.metadata?.order || 0))
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch services')
  }
}

export async function getBenefits(): Promise<Benefit[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'benefits' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    const benefits = response.objects as Benefit[]
    return benefits.sort((a, b) => (a.metadata?.order || 0) - (b.metadata?.order || 0))
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch benefits')
  }
}

export async function getProcessSteps(): Promise<ProcessStep[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'process-steps' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    const steps = response.objects as ProcessStep[]
    return steps.sort((a, b) => (a.metadata?.step_number || 0) - (b.metadata?.step_number || 0))
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch process steps')
  }
}