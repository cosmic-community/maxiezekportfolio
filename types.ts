export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface FloatingCard {
  label?: string;
  value?: string;
}

export interface SocialLink {
  platform?: string;
  url?: string;
}

export interface CounterStat {
  label?: string;
  value?: string;
  suffix?: string;
}

export interface SiteSettings extends CosmicObject {
  type: 'site-settings';
  metadata: {
    practitioner_name?: string;
    professional_title?: string;
    logo?: CosmicImage;
    hero_headline?: string;
    hero_intro?: string;
    hero_image?: CosmicImage;
    primary_cta_label?: string;
    secondary_cta_label?: string;
    floating_cards?: FloatingCard[];
    whatsapp_number?: string;
    email?: string;
    office_address?: string;
    google_maps_embed_url?: string;
    office_hours?: string;
    social_links?: SocialLink[];
    privacy_policy?: string;
  };
}

export interface AboutSection extends CosmicObject {
  type: 'about-section';
  metadata: {
    headline?: string;
    philosophy?: string;
    portrait?: CosmicImage;
    counter_stats?: CounterStat[];
  };
}

export interface Service extends CosmicObject {
  type: 'services';
  metadata: {
    title?: string;
    icon?: string;
    description?: string;
    order?: number;
  };
}

export interface Benefit extends CosmicObject {
  type: 'benefits';
  metadata: {
    title?: string;
    icon?: string;
    description?: string;
    order?: number;
  };
}

export interface ProcessStep extends CosmicObject {
  type: 'process-steps';
  metadata: {
    step_number?: number;
    title?: string;
    icon?: string;
    description?: string;
  };
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}