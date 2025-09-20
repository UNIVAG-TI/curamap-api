import { fastify } from "fastify"
import { 
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider
} from "fastify-type-provider-zod"
import fastifyCors from "@fastify/cors"
import { env } from "./env.ts"
import { createUsers } from "./routes/users.ts"
import { createHospitals } from "./routes/hospitals.ts"

const app = fastify().withTypeProvider<ZodTypeProvider>()

app.register(fastifyCors, {
  origin: "*"
})

app.setSerializerCompiler(serializerCompiler)
app.setValidatorCompiler(validatorCompiler)

app.get("/health", () => {
  return "OK"
})

app.register(createUsers)
app.register(createHospitals)

app.listen({ port: env.PORT }).then(() => {
    console.log(process.env.PORT)
    console.log("🟢HTTP Server Running!")
  })