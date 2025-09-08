import axios from 'axios'
import React, { useEffect, useReducer, useState } from 'react'

const validation = {
  name: "",
  email: '',
  password: '',
  Cpassword: ''
}

const formvalidation = (state, action) => {
  switch (action.type) {
    case 'add':
      return { ...state, [action.field]: action.value }
    case 'remove':
      return validation
    default:
      return state
  }
}

const reduceitem = (state, action) => {
  switch (action.type) {
    case "set": // set from backend
      return action.payload
    case "value": // add new
      return [...state, action.payload]
    case 'update': // replace updated array
      return action.payload
    case "delete":
      return state.filter((_, id) => id !== action.payload)
    default:
      return state
  }
}

const Header = () => {
  const [items, setItems] = useReducer(formvalidation, validation)
  const [state, dispatch] = useReducer(reduceitem, [])
  const [check, setCheck] = useState(null)
  const [editId, setEditId] = useState(null)

  const APIURL = 'http://localhost:8000/item'

  // fetch all items on mount
  useEffect(() => {
    const fetchdata = async () => {
      const response = await axios.get(APIURL)
      dispatch({ type: "set", payload: response.data })
    }
    fetchdata()
  }, [])

  const handleChange = (e) => {
    setItems({ type: "add", field: e.target.name, value: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (check !== null && editId) {
        // update existing record
        const response = await axios.put(`${APIURL}/${editId}`, items)
        const updatedList = [...state]
        updatedList[check] = response.data
        dispatch({ type: "update", payload: updatedList })
        setCheck(null)
        setEditId(null)
      } else {
        // create new record
        const response = await axios.post(APIURL, items)
        dispatch({ type: "value", payload: response.data })
      }
      setItems({ type: "remove" })
    } catch (error) {
      console.error("Error saving item", error)
    }
  }

  const handleDelete = async (id, index) => {
    try {
      await axios.delete(`${APIURL}/${id}`)
      dispatch({ type: "delete", payload: index })
    } catch (error) {
      console.error("Error deleting item", error)
    }
  }

  const handleEdit = (item, index) => {
    for (let key in item) {
      setItems({ type: "add", field: key, value: item[key] })
    }
    setCheck(index)
    setEditId(item._id) // save backend id for update
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className='bg-slate-400 w-[50%] m-auto mt-20 h-[500px] px-20 py-28'>
        <label htmlFor='name' className='flex'>Name:-</label>
        <input
          className='w-[500px] my-3'
          type='text'
          placeholder='please enter the name'
          name='name'
          id='name'
          value={items.name}
          onChange={handleChange}
        />
        <label htmlFor='email' className='flex'>Email:-</label>
        <input
          className='w-[500px] my-3'
          type='email'
          placeholder='please enter the email'
          id='email'
          name='email'
          value={items.email}
          onChange={handleChange}
        />
        <label htmlFor='password' className='flex'>Password:-</label>
        <input
          className='w-[500px] my-3'
          type='password'
          placeholder='please enter the password'
          id='password'
          name='password'
          value={items.password}
          onChange={handleChange}
        />
        <label htmlFor='Cpassword' className='flex'>Confirm Password:-</label>
        <input
          className='w-[500px] my-3'
          type='password'
          placeholder='please confirm password'
          id='Cpassword'
          name='Cpassword'
          value={items.Cpassword}
          onChange={handleChange}
        />
        <button type='submit' className='flex'>
          {check !== null ? "Update" : "Submit"}
        </button>
      </form>

      <div className=''>
        {state.map((item, index) => (
          <ul key={item._id || index} className='flex gap-5'>
            <li>{item.name}</li>
            <li>{item.email}</li>
            <li>{item.password}</li>
            <li>{item.Cpassword}</li>
            <li
              onClick={() => handleEdit(item, index)}
              className="cursor-pointer text-blue-600"
            >
              Edit
            </li>
            <li
              onClick={() => handleDelete(item._id, index)}
              className="cursor-pointer text-red-600"
            >
              Delete
            </li>
          </ul>
        ))}
      </div>
    </div>
  )
}

export default Header
