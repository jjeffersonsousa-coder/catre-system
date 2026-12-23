// Caminho público de uma foto em /public/fotos (os nomes têm espaços e acentos)
export const foto = (name: string) => `/fotos/${encodeURIComponent(name)}`
