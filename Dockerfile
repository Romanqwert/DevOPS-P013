# Usa una imagen base oficial de Node.js ligera
FROM node:18-alpine

# Establece el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copia el package.json y package-lock.json (si existe)
COPY package*.json ./

# Instala las dependencias de la aplicación
RUN npm install --production

# Copia el resto del código fuente
COPY . .

# Expone el puerto que la aplicación utilizará
EXPOSE 3000

# Define el comando para iniciar la aplicación
CMD ["node", "server.js"]
