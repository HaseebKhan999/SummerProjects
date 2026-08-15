import { useState } from 'react'

function MultiTableCRUD() {

  const [orders, setOrders] = useState([])
  const [orderItems, setOrderItems] = useState([])

  const [nextOrderId, setNextOrderId] = useState(1)
  const [nextItemId, setNextItemId] = useState(1)
  const [activeTab, setActiveTab] = useState('orders')
  const [orderForm, setOrderForm] = useState({
    customer: '',
    date: ''
  })
  const [itemRows, setItemRows] = useState([
    { id: 1, name: '', qty: 1, price: '' }  
  ])
  const [itemRowCounter, setItemRowCounter] = useState(2) 


  function handleOrderChange(e) {
    const { name, value } = e.target
    setOrderForm({ ...orderForm, [name]: value })
  }

  function handleItemChange(rowId, field, value) {
    setItemRows(itemRows.map(row =>
      row.id === rowId ? { ...row, [field]: value } : row
    ))
  }

  function addItemRow() {
    setItemRows([...itemRows, { id: itemRowCounter, name: '', qty: 1, price: '' }])
    setItemRowCounter(itemRowCounter + 1)
  }

  function removeItemRow(rowId) {
    if (itemRows.length === 1) return
    setItemRows(itemRows.filter(row => row.id !== rowId))
  }

  function handlePlaceOrder(e) {
    e.preventDefault()
    if (!orderForm.customer || !orderForm.date) {
      alert('Please fill in customer name and date')
      return
    }
    for (let row of itemRows) {
      if (!row.name || !row.qty || !row.price) {
        alert('Please fill in all item details')
        return
      }
    }

    const orderId = nextOrderId

    const total = itemRows.reduce((sum, row) => {
      return sum + (parseFloat(row.price) * parseInt(row.qty))
    }, 0) 
    const newOrder = {
      orderId,
      customer: orderForm.customer,
      date: orderForm.date,
      total
    }
    setOrders([...orders, newOrder])
    let currentItemId = nextItemId
    const newItems = itemRows.map(row => ({
      itemId: currentItemId++, 
      orderId,                 
      name: row.name,
      qty: parseInt(row.qty),
      price: parseFloat(row.price)
    }))
    setOrderItems([...orderItems, ...newItems])
    setNextOrderId(nextOrderId + 1)
    setNextItemId(currentItemId)

    setOrderForm({ customer: '', date: '' })
    setItemRows([{ id: 1, name: '', qty: 1, price: '' }])
    setItemRowCounter(2)
  }


  function handleDeleteOrder(orderId) {
    setOrders(orders.filter(o => o.orderId !== orderId))
    setOrderItems(orderItems.filter(i => i.orderId !== orderId))
  }


  return (
    <div className="section">
      <h2>Task 2 — Single Form, Multiple Tables</h2>

      <form onSubmit={handlePlaceOrder} className="form-card">
        <div className="form-row">
          <div className="form-group">
            <label>Customer Name</label>
            <input
              type="text"
              name="customer"
              value={orderForm.customer}
              onChange={handleOrderChange}
              placeholder="e.g. Ali Shah"
            />
          </div>
          <div className="form-group">
            <label>Order Date</label>
            <input
              type="date"
              name="date"
              value={orderForm.date}
              onChange={handleOrderChange}
            />
          </div>
        </div>

        <p className="sub-heading">Order Items → saved to order_items table</p>
        {itemRows.map(row => (
          <div key={row.id} className="item-row">
            <div className="form-group">
              <label>Product</label>
              <input
                type="text"
                value={row.name}
                onChange={e => handleItemChange(row.id, 'name', e.target.value)}
                placeholder="e.g. Laptop"
              />
            </div>
            <div className="form-group">
              <label>Qty</label>
              <input
                type="number"
                value={row.qty}
                onChange={e => handleItemChange(row.id, 'qty', e.target.value)}
                min="1"
              />
            </div>
            <div className="form-group">
              <label>Price (PKR)</label>
              <input
                type="number"
                value={row.price}
                onChange={e => handleItemChange(row.id, 'price', e.target.value)}
                placeholder="0"
              />
            </div>
            <button
              type="button"
              onClick={() => removeItemRow(row.id)}
              className="btn-delete"
              disabled={itemRows.length === 1}  
            >
              ✕
            </button>
          </div>
        ))}

        <div className="form-actions">
          <button type="button" onClick={addItemRow} className="btn-secondary">
            + Add Item
          </button>
          <button type="submit" className="btn-primary">
            Place Order
          </button>
        </div>
      </form>

      <div className="tab-bar">
        <button
          className={activeTab === 'orders' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('orders')}
        >
          Orders Table
        </button>
        <button
          className={activeTab === 'items' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('items')}
        >
          Order Items Table
        </button>
      </div>
      {activeTab === 'orders' && (
        <table className="data-table">
          <thead>
            <tr>
              <th>order_id</th>
              <th>customer_name</th>
              <th>order_date</th>
              <th>total_amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr><td colSpan="5" className="empty-row">No orders yet</td></tr>
            ) : (
              orders.map(order => (
                <tr key={order.orderId}>
                  <td>{order.orderId}</td>
                  <td>{order.customer}</td>
                  <td>{order.date}</td>
                  <td>PKR {order.total.toLocaleString()}</td>
                  <td>
                    <button onClick={() => handleDeleteOrder(order.orderId)} className="btn-delete">
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
      {activeTab === 'items' && (
        <table className="data-table">
          <thead>
            <tr>
              <th>item_id</th>
              <th>order_id (FK)</th>
              <th>product_name</th>
              <th>qty</th>
              <th>price</th>
            </tr>
          </thead>
          <tbody>
            {orderItems.length === 0 ? (
              <tr><td colSpan="5" className="empty-row">No items yet</td></tr>
            ) : (
              orderItems.map(item => (
                <tr key={item.itemId}>
                  <td>{item.itemId}</td>
                  <td>→ {item.orderId}</td>   
                  <td>{item.name}</td>
                  <td>{item.qty}</td>
                  <td>PKR {item.price.toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default MultiTableCRUD