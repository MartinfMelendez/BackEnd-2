import { z } from 'zod'

export const registrarValidacion = z.object({
    firstName: z.string().min(3, { message: 'El nombre es un campo obligatorio y debe contener al menos 3 caracteres' }),
    lastName: z.string().min(3, { message: 'El apellido es un campo obligatorio y debe contener al menos 3 caracteres' }),
    email: z.email({ message: 'El formato de email no es válido' }).trim(),
    password: z.string().min(8, { message: 'La contraseña es un campo obligatorio y debe contener 8 o más caracteres' })
})