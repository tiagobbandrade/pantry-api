import { PrismaClient } from '../src/generated/prisma/client.js'
import { PrismaPg } from '@prisma/adapter-pg'
import bcryptjs from 'bcryptjs'
import dayjs from 'dayjs'

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('Seeding database...')

  // Criar usuário de teste
  const passwordHash = await bcryptjs.hash('123456', 10)

  const user = await prisma.user.upsert({
    where: { email: 'teste@email.com' },
    update: {},
    create: {
      name: 'Usuário Teste',
      email: 'teste@email.com',
      passwordHash,
    },
  })

  console.log(`Usuário criado: ${user.email}`)

  // Criar itens de exemplo
  const items = [
    {
      name: 'Arroz Integral',
      category: 'Grãos',
      quantity: 3,
      unit: 'kg',
      unitPrice: 8.5,
      expirationDate: dayjs().add(6, 'month').toDate(),
      purchaseDate: dayjs().subtract(1, 'week').toDate(),
      brand: 'Tio João',
      minimumStock: 2,
      notes: 'Preferir integral',
    },
    {
      name: 'Feijão Carioca',
      category: 'Grãos',
      quantity: 2,
      unit: 'kg',
      unitPrice: 7.9,
      expirationDate: dayjs().add(4, 'month').toDate(),
      purchaseDate: dayjs().subtract(2, 'week').toDate(),
      brand: 'Camil',
      minimumStock: 1,
    },
    {
      name: 'Leite Integral',
      category: 'Laticínios',
      quantity: 6,
      unit: 'litro',
      unitPrice: 5.49,
      expirationDate: dayjs().add(3, 'day').toDate(),
      purchaseDate: dayjs().subtract(5, 'day').toDate(),
      brand: 'Piracanjuba',
      minimumStock: 4,
    },
    {
      name: 'Macarrão Espaguete',
      category: 'Massas',
      quantity: 5,
      unit: 'pacote',
      unitPrice: 4.29,
      expirationDate: dayjs().add(1, 'year').toDate(),
      purchaseDate: dayjs().subtract(1, 'month').toDate(),
      brand: 'Barilla',
      minimumStock: 2,
    },
    {
      name: 'Azeite Extra Virgem',
      category: 'Óleos',
      quantity: 1,
      unit: 'garrafa',
      unitPrice: 32.9,
      expirationDate: dayjs().add(8, 'month').toDate(),
      purchaseDate: dayjs().subtract(3, 'day').toDate(),
      brand: 'Gallo',
      minimumStock: 1,
    },
    {
      name: 'Molho de Tomate',
      category: 'Molhos',
      quantity: 4,
      unit: 'lata',
      unitPrice: 3.49,
      expirationDate: dayjs().subtract(2, 'day').toDate(), // VENCIDO
      purchaseDate: dayjs().subtract(3, 'month').toDate(),
      brand: 'Pomarola',
      minimumStock: 2,
    },
    {
      name: 'Café Torrado',
      category: 'Bebidas',
      quantity: 1,
      unit: 'pacote',
      unitPrice: 18.9,
      expirationDate: dayjs().add(5, 'day').toDate(),
      purchaseDate: dayjs().subtract(2, 'month').toDate(),
      brand: 'Melitta',
      minimumStock: 2, // ESTOQUE BAIXO
    },
    {
      name: 'Açúcar Cristal',
      category: 'Doces',
      quantity: 2,
      unit: 'kg',
      unitPrice: 4.99,
      expirationDate: dayjs().add(1, 'year').toDate(),
      purchaseDate: dayjs().subtract(2, 'week').toDate(),
      brand: 'União',
      minimumStock: 1,
    },
    {
      name: 'Sal Refinado',
      category: 'Temperos',
      quantity: 1,
      unit: 'kg',
      unitPrice: 2.49,
      expirationDate: dayjs().add(2, 'year').toDate(),
      purchaseDate: dayjs().subtract(1, 'month').toDate(),
      brand: 'Cisne',
      minimumStock: 1,
    },
    {
      name: 'Biscoito Cream Cracker',
      category: 'Biscoitos',
      quantity: 3,
      unit: 'pacote',
      unitPrice: 5.79,
      expirationDate: dayjs().add(2, 'month').toDate(),
      purchaseDate: dayjs().subtract(1, 'week').toDate(),
      brand: 'Piraquê',
      minimumStock: 2,
    },
  ]

  for (const item of items) {
    await prisma.pantryItem.create({
      data: {
        userId: user.id,
        ...item,
      },
    })
  }

  console.log(`${items.length} itens criados na despensa.`)
  console.log('Seed finalizado!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
