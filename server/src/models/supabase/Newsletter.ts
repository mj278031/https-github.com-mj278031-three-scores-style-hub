import { supabase } from '../../config/supabase.js';

export interface Newsletter {
  id?: string;
  email: string;
  name?: string;
  subscribed: boolean;
  subscribed_at?: string;
  unsubscribed_at?: string;
  created_at?: string;
  updated_at?: string;
}

export class NewsletterModel {
  static async create(newsletterData: Omit<Newsletter, 'id' | 'created_at' | 'updated_at'>): Promise<Newsletter | null> {
    const { data, error } = await supabase
      .from('newsletter')
      .insert(newsletterData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async findById(id: string): Promise<Newsletter | null> {
    const { data, error } = await supabase
      .from('newsletter')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) return null;
    return data;
  }

  static async findByEmail(email: string): Promise<Newsletter | null> {
    const { data, error } = await supabase
      .from('newsletter')
      .select('*')
      .eq('email', email)
      .single();
    
    if (error) return null;
    return data;
  }

  static async findAll(filter: { subscribed?: boolean } = {}): Promise<Newsletter[]> {
    let query = supabase.from('newsletter').select('*').order('created_at', { ascending: false });
    
    if (filter.subscribed !== undefined) {
      query = query.eq('subscribed', filter.subscribed);
    }
    
    const { data, error } = await query;
    
    if (error) throw error;
    return data || [];
  }

  static async update(id: string, updateData: Partial<Newsletter>): Promise<Newsletter | null> {
    const { data, error } = await supabase
      .from('newsletter')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async unsubscribe(email: string): Promise<Newsletter | null> {
    const { data, error } = await supabase
      .from('newsletter')
      .update({ 
        subscribed: false, 
        unsubscribed_at: new Date().toISOString() 
      })
      .eq('email', email)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async subscribe(email: string, name?: string): Promise<Newsletter | null> {
    // Check if already exists
    const existing = await this.findByEmail(email);
    
    if (existing) {
      // Update existing subscription
      return this.update(existing.id!, {
        subscribed: true,
        subscribed_at: new Date().toISOString(),
        unsubscribed_at: undefined
      });
    } else {
      // Create new subscription
      return this.create({
        email,
        name,
        subscribed: true,
        subscribed_at: new Date().toISOString()
      });
    }
  }
}
