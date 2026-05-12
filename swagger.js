// swagger.js

import swaggerJSDoc from 'swagger-jsdoc'
import swaggerUi from 'swagger-ui-express'
import dotenv from 'dotenv'
import { authenticateToken } from './middleware/auth.js'

dotenv.config()

const port = process.env.PORT || 8080
const apiUrl = process.env.API_URL || `http://localhost:${port}`
const apiName = process.env.API_NAME || 'Development Server'
const apiVersion = process.env.API_VERSION || '1.0.0'

// Basic metadata for Swagger documentation
const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Demo N8N API',
    version: apiVersion,
    description: 'API documentation for Demo N8N Project',
  },
  servers: [
    {
      url: `${apiUrl}/api`,
      description: apiName,
    },
  ],
}

const options = {
  swaggerDefinition,
  apis: ['./routes/*.js'], // Adjust path as needed
}

const swaggerSpec = swaggerJSDoc(options)

function setupSwagger(app) {
  app.use(
    '/api-docs',
    authenticateToken,
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
      swaggerOptions: {
        docExpansion: 'none',
      },
    })
  )
}

export default setupSwagger
