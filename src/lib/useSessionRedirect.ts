export const homeFor = (role: 'admin' | 'cliente') => (role === 'admin' ? '/administrador' : '/pedidos')
