// import { request } from "http"
// import { User } from "next-auth"

// require('../src/init')
// // import config from '@/configs/config'
// // import { User } from '@/models'
// // import { Prisma, PrismaClient } from '../src/generated/client'
// // import { DefaultArgs } from '@prisma/client/runtime/library'
// // import * as request from 'supertest'

// const testServer = 'http://localhost:4000/api/v1/posister'
// const adminTestServer = 'http://localhost:4000/api/v1/backoffice'

// interface FrontUser {
//     id: number
//     type: string
//     serverUrl: string
//     session_token?: any

//     username: string
//     password: string
// }

// export const userTest: {
//     user1: FrontUser
//     admin: FrontUser
// } = {
//     user1: {
//         id: -1,
//         type: 'front',
//         serverUrl: testServer,
//         username: `vutpov`,
//         password: `123456`,
//     },

//     admin: {
//         id: 1,
//         type: 'admin',
//         serverUrl: adminTestServer,
//         username: `admin`,
//         password: `123456`,
//     },
// }

// let connection: {
//     clear(args: {
//         agent: any
//         all?: boolean
//         [index: string]: any
//     }): Promise<void>
//     prisma: Prisma<Prisma.PrismaClientOptions, never, DefaultArgs>
// }

// const getConnection = () => {
//     if (!connection) {
//         connection = {
//             async clear({ agent, all, ...args }) {
//                 let requestResult = await agent(`http://localhost:4000`)
//                     .post(`/testing/reset-data-test`)
//                     .set({
//                         Accept: 'application/json',
//                         'content-type': 'application/json',
//                     })
//                     .send({
//                         ...args,
//                         clearFeatureFlags: all,
//                     })

//                 // console.log(requestResult)
//             },
//             prisma: new PrismaClient(),
//         }
//     }
//     return connection
// }

// export const getUserTest: (userOption: keyof typeof userTest) => Promise<
//     FrontUser &
//         User & {
//             getRequest: () => request.SuperTest<request.Test>
//         }
// > = async (userOption) => {
//     let result = userTest[userOption]
//     const serverUrl = result.serverUrl
//     const response = await request(serverUrl).post('/auth/login').send({
//         username: result.username,
//         password: result.password,
//         device_info: 'this is a details of client info',
//     })

//     const defaultAgent = new Proxy(request(serverUrl), {
//         get:
//             (target, name) =>
//             (...args) =>
//                 (target as any)[name](...args).set({
//                     Authorization: `Bearer ${response.body.session_token}`,
//                     Accept: 'application/json',
//                 }),
//     })
//     const merchantId = (
//         await getConnection().prisma.user.findFirst({
//             where: {
//                 id: result.id,
//             },
//         })
//     ).merchantId

//     const me = await await defaultAgent.get('/auth/me').send()

//     const newResult = {
//         ...result,
//         ...me.body,
//         getRequest: () => defaultAgent,
//         merchantId,
//     }

//     // console.log(newResult)

//     userTest[userOption] = {
//         ...newResult,
//     }
//     return newResult
// }

// export default getConnection()
