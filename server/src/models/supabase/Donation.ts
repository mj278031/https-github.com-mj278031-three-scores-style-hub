import { supabase } from '../../config/supabase.js';

export interface Donation {
  id?: string;
  amount: number;
  donor_name: string;
  donor_email: string;
  message?: string;
  status: 'pending' | 'completed' | 'failed';
  stripe_payment_intent_id?: string;
  receipt_url?: string;
  created_at?: string;
  updated_at?: string;
}

export class DonationModel {
  static async create(donationData: Omit<Donation, 'id' | 'created_at' | 'updated_at'>): Promise<Donation | null> {
    const { data, error } = await supabase
      .from('donations')
      .insert(donationData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async findById(id: string): Promise<Donation | null> {
    const { data, error } = await supabase
      .from('donations')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) return null;
    return data;
  }

  static async findAll(filter: { status?: string } = {}): Promise<Donation[]> {
    let query = supabase.from('donations').select('*').order('created_at', { ascending: false });
    
    if (filter.status) {
      query = query.eq('status', filter.status);
    }
    
    const { data, error } = await query;
    
    if (error) throw error;
    return data || [];
  }

  static async update(id: string, updateData: Partial<Donation>): Promise<Donation | null> {
    const { data, error } = await supabase
      .from('donations')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async findByEmail(email: string): Promise<Donation[]> {
    const { data, error } = await supabase
      .from('donations')
      .select('*')
      .eq('donor_email', email)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  }

  static async getTotalDonations(): Promise<number> {
    const { data, error } = await supabase
      .from('donations')
      .select('amount')
      .eq('status', 'completed');
    
    if (error) throw error;
    
    return data?.reduce((total: number, donation: any) => total + Number(donation.amount), 0) || 0;
  }
}
