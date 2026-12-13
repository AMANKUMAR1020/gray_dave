
import React from 'react'

function AddItem({newItem,setNewItem,handleSubmit}) {
  return (
  <form className='addform' onSubmit={handleSubmit}>
        <label htmlFor='addItem'>Add Item</label>
        <input
        autoFocus
        id='addItem'
        type='text'
        placeholder='Add Item'
        required
        value={newItem}
        onChange={(e)=> setNewItem(e.target.value)}
        />
        <button
        type='submit'
        aria-label='Add Item'>
           submit
        </button>
    </form>)
}

export default AddItem