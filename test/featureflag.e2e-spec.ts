// import request = require('supertest')
// import connection, { getUserTest } from './connection'
// import * as matchers from 'jest-extended'

// expect.extend(matchers)

// let timeout = 15000
// describe('Feature flags (e2e)', () => {
//     beforeEach(async () => {
//         // await connection.clear({ agent: request, all: true })
//     }, timeout)

//     afterAll(async () => {
//         try {
//             await connection.prisma.$disconnect()
//         } catch (e) {
//             console.log(e)
//         }
//     })

//     describe('Feature Flags', () => {
//         it(
//             'User create subscription has feature flags',
//             async () => {
//                 const userTest1 = await getUserTest('user1')

//                 const adminUser = await getUserTest('admin')

//                 // console.log(userTest1, 'userTest1')
//                 // clean up
//                 await connection.prisma.merchantSubscription.deleteMany({
//                     where: {
//                         merchantId: userTest1.merchantId,
//                         planId: {
//                             not: 'free',
//                         },
//                     },
//                 })

//                 const subscriptionRes = await userTest1
//                     .getRequest()
//                     .post(`/subscriptions`)
//                     .send({
//                         plan_id: 'business',
//                         plan_type: 'monthly',
//                         price: 29,
//                         price_after_discount: 29,
//                         payment_process_type: 'Manual',
//                         payment_method: 'BankTransfer',
//                         payment_options: {
//                             proof: 'https://vfs-server-usercontent-devx1.ctdn.dev/v/97e40e87-d755-4a5d-aa83-7599947c689a/iqKnVQnkNgWs4GB5.jpg',
//                         },
//                         currency: 'USD',
//                     })

//                 await new Promise((resolve) => setTimeout(resolve, 2000))

//                 const today = new Date()
//                 const plus30Days = new Date(today)
//                 plus30Days.setDate(today.getDate() + 30)

//                 const endingUrl = `/subscriptions/${subscriptionRes.body.id}`
//                 const adminRes = await adminUser
//                     .getRequest()
//                     .put(endingUrl)
//                     //@ts-ignore
//                     .set(`x-merchant-id`, userTest1.merchantId)
//                     .send({
//                         status: 'Active',
//                         start_date: today.toISOString(),
//                         end_date: plus30Days.toISOString(),
//                     })

//                 console.log(
//                     adminRes.body,
//                     'adminRes.body',
//                     adminUser.serverUrl,
//                     endingUrl,
//                 )

//                 const result =
//                     await connection.prisma.merchantSubscriptionFeatureFlag.findMany(
//                         {
//                             where: {
//                                 merchantSubscriptionId: subscriptionRes.body.id,
//                             },
//                         },
//                     )

//                 expect(result.length).toBe(2)
//             },
//             timeout,
//         )
//     })
// })
