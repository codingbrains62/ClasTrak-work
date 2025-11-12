import { useFetch } from '@vueuse/core'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
if (!API_BASE_URL) throw new Error('VITE_API_BASE_URL is not defined in .env')

  /**
 * Fetch entities from the API with optional filters and search.
 * @param {Object} params - API parameters
 * @param {string} params.searchText - Optional search text
 * @param {number} params.id - Optional entity manager id
 * @param {number} params.orgid - Organization id
 * @param {string} params.thestatus - 'all' | 'active' | 'inactive'
 * @returns {Array} List of entities
 */




export const getEntities = async ({ id = -1, orgid = 3322, thestatus = 'all', searchText = '',  }) => {
    try{
        const url = new URL(`${API_BASE_URL}/entitymanager/get-entities`)
        url.searchParams.append('id', id)
        url.searchParams.append('orgid', orgid)
        url.searchParams.append('thestatus', thestatus)
          if (searchText) {
            url.searchParams.append('thefindvariable', searchText)
          }
        const { data, error } = await useFetch(url.toString()).json()
          if (error.value) {
                console.error('API Error:', error.value)
                return []
              }
              return data.value || []
      } catch (err) {
              console.error('Fetch Entities Error:', err)
              return []
      }
}
//search api
// export const searchEntities = async ({ searchText, id = -1, orgid = 3322, thestatus = 'all' }) => {
//   try {
//     const url = new URL(`${API_BASE_URL}/entitymanager/get-entities`)
//     url.searchParams.append('id', id)
//     url.searchParams.append('orgid', orgid)
//     url.searchParams.append('thestatus', thestatus)
//     url.searchParams.append('thefindvariable', searchText)

//     const { data, error } = await useFetch(url.toString()).json()

//     if (error.value) {
//       console.error('Search API Error:', error.value)
//       return []
//     }

//     return data.value || []
//   } catch (err) {
//     console.error('searchEntities Fetch Error:', err)
//     return []
//   }
// }
