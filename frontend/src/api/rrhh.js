import api from './client'

export const rrhhApi = {
  getEmpleados: (params) => api.get('/api/rrhh/empleados', { params }).then(r => r.data),
  getEmpleado: (id) => api.get(`/api/rrhh/empleados/${id}`).then(r => r.data),
  crearEmpleado: (data) => api.post('/api/rrhh/empleados', data).then(r => r.data),
  actualizarEmpleado: (id, data) => api.put(`/api/rrhh/empleados/${id}`, data).then(r => r.data),
  bajaEmpleado: (id) => api.delete(`/api/rrhh/empleados/${id}`),
  getStats: () => api.get('/api/rrhh/stats').then(r => r.data),
}
