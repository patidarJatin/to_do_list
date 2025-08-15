import axios from 'axios'

const API_URL = "http://localhost:3000"

export const getAllToDo = async () => {
    const response = await axios.get(`${API_URL}`)
    return response.data
}
 export const createToDo = async (todo) => {
  const response = await axios.post(`${API_URL}`, todo, {
    headers: { "Content-Type": "application/json" },
  });
  console.log(response.data)
    return response.data
}

export const updateToDo = async (id, todo) => {
  const response = await axios.patch(`${API_URL}/${id}`, todo, {
    headers: { "Content-Type": "application/json" },
  });
  console.log(response.data)
    return response.data
}

export const deleteToDo = async (id) => {
  console.log(id)
  const response = await axios.delete(`${API_URL}/${id}`,{
    headers: { "Content-Type": "application/json" },
  });
  console.log(response.data)
    return response.data
}