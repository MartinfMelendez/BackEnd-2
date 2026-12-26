import { z } from 'zod'

export const registrarValidacion = z.object({
    first_name: z.string().trim().toLowerCase().min(3, { message: 'El nombre es un campo obligatorio y debe contener al menos 3 caracteres' }),
    last_name: z.string().trim().toLowerCase().min(3, { message: 'El apellido es un campo obligatorio y debe contener al menos 3 caracteres' }),
    email: z.string().trim().toLowerCase().email({ message: 'El formato de email no es válido' }),
    password: z.string().trim().min(8, { message: 'La contraseña es un campo obligatorio y debe contener 8 o más caracteres' })
})

export const validarLogin = z.object({
    email: z.string().trim().toLowerCase().email({ message: 'El formato de email no es válido' }),
    password: z.string().trim().min(8, { message: 'La contraseña es un campo obligatorio y debe contener 8 o más caracteres' })
})