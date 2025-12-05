const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

class ApiClient {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('token');
    }
  }

  setToken(token: string) {
    this.token = token;
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
    }
  }

  clearToken() {
    this.token = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: response.statusText }));
      throw new Error(error.message || 'Error en la petición');
    }

    return response.json();
  }

  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  async post<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async patch<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

export const api = new ApiClient(API_URL);

// Auth
export const authApi = {
  login: (email: string, password: string) =>
    api.post<{ access_token: string; usuario: any }>('/auth/login', { email, password }),
  getProfile: () => api.get('/auth/profile'),
};

// Productos
export const productosApi = {
  getAll: () => api.get('/productos'),
  getById: (id: string) => api.get(`/productos/${id}`),
  create: (data: any) => api.post('/productos', data),
  update: (id: string, data: any) => api.patch(`/productos/${id}`, data),
  delete: (id: string) => api.delete(`/productos/${id}`),
  getStockBajo: () => api.get('/productos?stockBajo=true'),
};

// Movimientos
export const movimientosApi = {
  getAll: (productoId?: string) =>
    api.get(productoId ? `/movimientos?productoId=${productoId}` : '/movimientos'),
  getById: (id: string) => api.get(`/movimientos/${id}`),
  create: (data: any) => api.post('/movimientos', data),
};

// Ventas
export const ventasApi = {
  getAll: (fechaInicio?: string, fechaFin?: string) => {
    const params = new URLSearchParams();
    if (fechaInicio) params.append('fechaInicio', fechaInicio);
    if (fechaFin) params.append('fechaFin', fechaFin);
    return api.get(`/ventas?${params.toString()}`);
  },
  getById: (id: string) => api.get(`/ventas/${id}`),
  create: (data: any) => api.post('/ventas', data),
};

// Facturas
export const facturasApi = {
  getAll: () => api.get('/facturas'),
  getById: (id: string) => api.get(`/facturas/${id}`),
  updateEstado: (id: string, estado: string) =>
    api.patch(`/facturas/${id}/estado`, { estado }),
};

// Reportes
export const reportesApi = {
  getKPIs: (fechaInicio?: string, fechaFin?: string) => {
    const params = new URLSearchParams();
    if (fechaInicio) params.append('fechaInicio', fechaInicio);
    if (fechaFin) params.append('fechaFin', fechaFin);
    return api.get(`/reportes/kpis?${params.toString()}`);
  },
  getVentasPorFecha: (fechaInicio: string, fechaFin: string) =>
    api.get(`/reportes/ventas-por-fecha?fechaInicio=${fechaInicio}&fechaFin=${fechaFin}`),
  getProductosMasVendidos: (fechaInicio?: string, fechaFin?: string, limit?: number) => {
    const params = new URLSearchParams();
    if (fechaInicio) params.append('fechaInicio', fechaInicio);
    if (fechaFin) params.append('fechaFin', fechaFin);
    if (limit) params.append('limit', limit.toString());
    return api.get(`/reportes/productos-mas-vendidos?${params.toString()}`);
  },
  getMargenBruto: (fechaInicio?: string, fechaFin?: string) => {
    const params = new URLSearchParams();
    if (fechaInicio) params.append('fechaInicio', fechaInicio);
    if (fechaFin) params.append('fechaFin', fechaFin);
    return api.get(`/reportes/margen-bruto?${params.toString()}`);
  },
  getEvolucionMensual: (months?: number) =>
    api.get(`/reportes/evolucion-mensual${months ? `?months=${months}` : ''}`),
};

// IA
export const iaApi = {
  getForecast: (productoId: string, dias?: number) =>
    api.post(`/ia/forecast/${productoId}${dias ? `?dias=${dias}` : ''}`),
  getAlertas: () => api.get('/ia/alertas'),
  chat: (mensaje: string, contexto?: any) => api.post('/ia/chat', { mensaje, contexto }),
};

// Usuarios
export const usuariosApi = {
  getAll: () => api.get('/usuarios'),
  getById: (id: string) => api.get(`/usuarios/${id}`),
  create: (data: any) => api.post('/usuarios', data),
  update: (id: string, data: any) => api.patch(`/usuarios/${id}`, data),
  delete: (id: string) => api.delete(`/usuarios/${id}`),
};

