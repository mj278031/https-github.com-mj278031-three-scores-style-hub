import { supabase } from '../../config/supabase.js';

export interface Project {
  id?: string;
  title: string;
  description: string;
  goal?: number;
  current_amount?: number;
  image_url?: string;
  status: 'active' | 'completed' | 'paused';
  progress?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Milestone {
  id?: string;
  project_id: string;
  title: string;
  description: string;
  completed: boolean;
  completed_at?: string;
  created_at?: string;
}

export class ProjectModel {
  static async create(projectData: Omit<Project, 'id' | 'created_at' | 'updated_at'>): Promise<Project | null> {
    const { data, error } = await supabase
      .from('projects')
      .insert(projectData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async findById(id: string): Promise<Project | null> {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) return null;
    return data;
  }

  static async findAll(filter: { status?: string } = {}): Promise<Project[]> {
    let query = supabase.from('projects').select('*').order('created_at', { ascending: false });
    
    if (filter.status) {
      query = query.eq('status', filter.status);
    }
    
    const { data, error } = await query;
    
    if (error) throw error;
    return data || [];
  }

  static async update(id: string, updateData: Partial<Project>): Promise<Project | null> {
    const { data, error } = await supabase
      .from('projects')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async delete(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id);
    
    return !error;
  }

  static async updateProgress(id: string): Promise<Project | null> {
    // This would typically calculate progress based on donations
    // For now, we'll just return the project
    return this.findById(id);
  }
}

export class MilestoneModel {
  static async create(milestoneData: Omit<Milestone, 'id' | 'created_at'>): Promise<Milestone | null> {
    const { data, error } = await supabase
      .from('milestones')
      .insert(milestoneData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async findByProjectId(projectId: string): Promise<Milestone[]> {
    const { data, error } = await supabase
      .from('milestones')
      .select('*')
      .eq('project_id', projectId)
      .order('created_at', { ascending: true });
    
    if (error) throw error;
    return data || [];
  }

  static async update(id: string, updateData: Partial<Milestone>): Promise<Milestone | null> {
    const { data, error } = await supabase
      .from('milestones')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
}
