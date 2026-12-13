const { z } = require('zod');

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

const productFilterQuerySchema = z.object({
  category: z.string().max(60).optional(),
  size: z.enum(['XS', 'S', 'M', 'L', 'XL', 'XXL']).optional(),
  fitType: z.enum(['slim', 'regular', 'oversize']).optional(),
  color: z.string().max(40).optional(),
  maxPrice: z.coerce.number().positive().max(500000).optional()
}).strict();

const sizeRecommendSchema = z.object({
  productId: z.string().regex(objectIdRegex, 'Некоректний ID товару'),
  height: z.number().min(120).max(230),
  weight: z.number().min(35).max(180),
  chest: z.number().min(65).max(150).nullable().optional(),
  preferredFit: z.enum(['slim', 'regular', 'oversize']).default('regular')
}).strict();

const createOrderSchema = z.object({
  customer: z.object({
    fullName: z.string().trim().min(3).max(100),
    phone: z.string().regex(/^\+380\d{9}$/, 'Телефон має відповідати +380XXXXXXXXX')
  }).strict(),
  delivery: z.object({
    cityName: z.string().trim().min(2).max(80),
    warehouseName: z.string().trim().min(3).max(200)
  }).strict(),
  items: z.array(
    z.object({
      productId: z.string().regex(objectIdRegex),
      size: z.enum(['XS', 'S', 'M', 'L', 'XL', 'XXL']),
      quantity: z.number().int().min(1).max(10)
    }).strict()
  ).min(1).max(20)
}).strict();

module.exports = { productFilterQuerySchema, sizeRecommendSchema, createOrderSchema };