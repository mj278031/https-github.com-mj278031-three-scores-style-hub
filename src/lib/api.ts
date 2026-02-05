const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Helper function to handle API responses
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: "An error occurred" }));
    throw new Error(error.error || error.message || "An error occurred");
  }
  return response.json();
}

// Get auth token from localStorage
function getAuthToken(): string | null {
  return localStorage.getItem("authToken");
}

// API client methods
export const api = {
  // Authentication
  async login(email: string, password: string) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });
    return handleResponse<{ token: string; user: any }>(response);
  },

  // Donations
  async createDonation(data: {
    amount: number;
    donorName: string;
    donorEmail: string;
    message?: string;
  }) {
    const response = await fetch(`${API_BASE_URL}/donations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  async getDonations() {
    const token = getAuthToken();
    if (!token) throw new Error("Not authenticated");
    
    const response = await fetch(`${API_BASE_URL}/donations`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },

  // Projects
  async getProjects() {
    const response = await fetch(`${API_BASE_URL}/projects`);
    return handleResponse<any[]>(response);
  },

  async getAllProjects() {
    const token = getAuthToken();
    if (!token) throw new Error("Not authenticated");
    
    const response = await fetch(`${API_BASE_URL}/projects/all`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return handleResponse<any[]>(response);
  },

  async createProject(data: {
    title: string;
    description: string;
    goal?: number;
    imageUrl?: string;
    status?: string;
  }) {
    const token = getAuthToken();
    if (!token) throw new Error("Not authenticated");
    
    const response = await fetch(`${API_BASE_URL}/projects`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  async updateProject(id: string, data: {
    title?: string;
    description?: string;
    goal?: number;
    currentAmount?: number;
    imageUrl?: string;
    status?: string;
    progress?: number;
  }) {
    const token = getAuthToken();
    if (!token) throw new Error("Not authenticated");
    
    const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  async deleteProject(id: string) {
    const token = getAuthToken();
    if (!token) throw new Error("Not authenticated");
    
    const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },

  // Contact messages
  async createContactMessage(data: {
    name: string;
    email: string;
    subject?: string;
    message: string;
  }) {
    const response = await fetch(`${API_BASE_URL}/contacts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  async getContactMessages() {
    const token = getAuthToken();
    if (!token) throw new Error("Not authenticated");
    
    const response = await fetch(`${API_BASE_URL}/contacts`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return handleResponse<any[]>(response);
  },

  async markMessageAsRead(id: string) {
    const token = getAuthToken();
    if (!token) throw new Error("Not authenticated");
    
    const response = await fetch(`${API_BASE_URL}/contacts/${id}/read`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },

  // Stats
  async getStats() {
    const response = await fetch(`${API_BASE_URL}/stats`);
    return handleResponse<{
      totalRaised: number;
      totalDonations: number;
      activeProjects: number;
    }>(response);
  },

  async getDetailedStats() {
    const token = getAuthToken();
    if (!token) throw new Error("Not authenticated");
    
    const response = await fetch(`${API_BASE_URL}/stats/detailed`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },

  // Payments
  async createPaymentIntent(data: {
    amount: number;
    donorName: string;
    donorEmail: string;
    message?: string;
  }) {
    const response = await fetch(`${API_BASE_URL}/payments/create-intent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return handleResponse<{ clientSecret: string; donationId: string }>(response);
  },

  async verifyPayment(donationId: string) {
    const response = await fetch(`${API_BASE_URL}/payments/verify/${donationId}`);
    return handleResponse<{ status: string; receiptUrl?: string }>(response);
  },

  // Newsletter
  async subscribeNewsletter(email: string, name?: string) {
    const response = await fetch(`${API_BASE_URL}/newsletter/subscribe`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, name }),
    });
    return handleResponse(response);
  },

  async unsubscribeNewsletter(email: string) {
    const response = await fetch(`${API_BASE_URL}/newsletter/unsubscribe`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });
    return handleResponse(response);
  },

  // Uploads
  async uploadImage(file: File) {
    const token = getAuthToken();
    if (!token) throw new Error("Not authenticated");
    
    const formData = new FormData();
    formData.append("image", file);
    
    const response = await fetch(`${API_BASE_URL}/uploads/image`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
    return handleResponse<{ url: string; filename: string }>(response);
  },
};

// Auth helper functions
export const auth = {
  setToken(token: string) {
    localStorage.setItem("authToken", token);
  },
  
  getToken(): string | null {
    return localStorage.getItem("authToken");
  },
  
  removeToken() {
    localStorage.removeItem("authToken");
  },
  
  isAuthenticated(): boolean {
    return !!this.getToken();
  },
};
