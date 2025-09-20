import { PrismaClient } from '@prisma/client'
import { z } from 'zod'
import type { FastifyPluginCallbackZod } from 'fastify-type-provider-zod'

const prisma = new PrismaClient()

export const createHospitals: FastifyPluginCallbackZod = async (app) => {
  app.post('/hospitals', {
    schema: {
      body: z.object({
        name: z.string().min(1, "Nome do hospital é obrigatório"),
        type: z.string().min(1, "Tipo é obrigatório"),  // Ex: "UPA", "UBS", "HOSPITAL"
        address: z.string().min(1, "Endereço é obrigatório")
      })
    }
  }, async (req, reply) => {
    const { name, type, address } = req.body

    try {
      const hospital = await prisma.hospital.create({
        data: { name, type, address }
      })

      return reply.status(201).send({
        message: "Hospital criado com sucesso!"
      })
    } catch (error: any) {
      throw error
    }
  })
}