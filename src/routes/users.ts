import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'
import { z } from 'zod'
import type { FastifyPluginCallbackZod } from 'fastify-type-provider-zod'

const prisma = new PrismaClient()

export const createUsers: FastifyPluginCallbackZod = async (app) => {
  app.post('/users', {
    schema: {
      body: z.object({
        name: z.string(),
        email: z.email("Email inválido"),
        password: z.string().min(6, "Senha inválida, no mínimo 6 caracteres"),
        role: z.enum(['ADMIN', 'PATIENT', 'DOCTOR'])
      })
    }
  }, async (req, reply) => {
    const { name, email, password, role } = req.body

    const passwordHash = await bcrypt.hash(password, 10)

    try {
      const user = await prisma.user.create({
        data: { name, email, password:passwordHash, role }
      })

      return reply.status(201).send({ 
        "message": "Usuário criado com sucesso!"
      })
    } catch (err: any) {
      throw err
    }
  })
  
  app.get('/users/doctors', async (req, reply) => {
    try {
      const doctors = await prisma.user.findMany({
        where: { role: 'DOCTOR' },
        select: { id: true, name: true, email: true, role: true }
      })
      return reply.status(200).send(doctors)
    } catch (err: any) {
      throw err
    }
  })
}


