// import { transformFields } from '@/utils/mapping'

// describe('transformFields', () => {
//     it('should transform fields with object', () => {
//         const transform = {
//             fields: [
//                 { from: 'name', to: 'firstName' },
//                 { from: 'age', to: 'yearsOld' },
//             ],
//         }
//         const data = { name: 'John', age: 30 }
//         const expected = { firstName: 'John', yearsOld: 30 }

//         expect(transformFields(transform, data)).toEqual(expected)
//     })

//     it('should transform fields with array', () => {
//         const transform = {
//             fields: [
//                 { from: 'name', to: 'firstName' },
//                 { from: 'age', to: 'yearsOld' },
//             ],
//         }
//         const data = [
//             { name: 'John', age: 30 },
//             { name: 'Jane', age: 25 },
//         ]
//         const expected = [
//             { firstName: 'John', yearsOld: 30 },
//             { firstName: 'Jane', yearsOld: 25 },
//         ]

//         expect(transformFields(transform, data)).toEqual(expected)
//     })
// })
