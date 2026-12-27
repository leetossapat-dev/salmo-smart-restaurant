import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ShoppingBag, Plus, Minus, X, Search, Fish, CheckCircle2 } from 'lucide-react'
import { supabase } from './supabase'
import './style.css'

const money = n => new Intl.NumberFormat('th-TH', { maximumFractionDigits: 0 }).format(Number(n || 0))
const fallbackPhoto = 'https://images.unsplash.com/photo-1579871494447-9811cf80d66b?w=900&q=85'
const heroPhoto = 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=85'

const categoryIcons = {
  'แซลมอน': <Fish size={14}/>,
  'ไก่': '🐔',
  'เนื้อวัว': '🥩',
  'กุ้งและทะเล': '🦐',
}

function App() {
  const [categories, setCategories] = useState([])
  const [items, setItems] = useState([])
  const [active, setActive] = useState('all')
  const [cart, setCart] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [showCart, setShowCart] = useState(false)
  const [sending, setSending] = useState(false)
  const [success, setSuccess] = useState('')
  const [table, setTable] = useState(null)
  const [note, setNote] = useState('')

  useEffect(() => {
    const load = async () => {
      if (!supabase) {
        setError('ยังไม่ได้ตั้งค่า Supabase กรุณากำหนดค่า Environment Variables ก่อน')
        setLoading(false); return
      }
      const params = new URLSearchParams(location.search)
      const tableNo = Number(params.get('table'))
      const token = params.get('token')
      let tableQuery = supabase.from('dining_tables').select('id,table_number,qr_token').eq('is_active', true)
      if (token) tableQuery = tableQuery.eq('qr_token', token)
      else if (tableNo) tableQuery = tableQuery.eq('table_number', tableNo)
      const [c, m, t] = await Promise.all([
        supabase.from('menu_categories').select('id,name,sort_order').eq('is_active', true).order('sort_order'),
        supabase.from('menu_items').select('id,category_id,name,description,price,image_url,is_available,is_recommended,sort_order').eq('is_available', true).order('sort_order'),
        token || tableNo ? tableQuery.maybeSingle() : Promise.resolve({ data: null, error: null })
      ])
      if (c.error || m.error || t.error) setError([c.error?.message,m.error?.message,t.error?.message].filter(Boolean).join(' · '))
      setCategories(c.data || [])
      setItems(m.data || [])
      setTable(t.data || null)
      setLoading(false)
    }
    load()
  }, [])

  const visible = useMemo(() => items.filter(i =>
    (active === 'all' || i.category_id === active) &&
    (!search || `${i.name} ${i.description || ''}`.toLowerCase().includes(search.toLowerCase()))
  ), [items, active, search])

  const count = Object.values(cart).reduce((a, b) => a + b.qty, 0)
  const total = Object.values(cart).reduce((a, b) => a + b.qty * Number(b.item.price), 0)
  const change = (item, delta) => setCart(old => {
    const next = { ...old }, qty = (next[item.id]?.qty || 0) + delta
    if (qty <= 0) delete next[item.id]
    else next[item.id] = { item, qty }
    return next
  })

  const submit = async () => {
    if (!supabase || !table || !count) return
    setSending(true); setError('')
    const { data: order, error: orderError } = await supabase.from('orders').insert({
      table_id: table.id, table_number: table.table_number, status: 'pending',
      subtotal: total, notes: note || null
    }).select('id,order_number').single()
    if (orderError) { setError(`ส่งออเดอร์ไม่สำเร็จ: ${orderError.message}`); setSending(false); return }
    const rows = Object.values(cart).map(({item,qty}) => ({
      order_id: order.id, menu_item_id: item.id, item_name: item.name,
      unit_price: item.price, quantity: qty, line_total: Number(item.price) * qty
    }))
    const { error: linesError } = await supabase.from('order_items').insert(rows)
    if (linesError) {
      setError(`สร้างออเดอร์แล้ว แต่บันทึกรายการอาหารไม่สำเร็จ กรุณาแจ้งพนักงาน (${linesError.message})`)
      setSending(false); return
    }
    setSuccess(`รับออเดอร์แล้ว${order.order_number ? ` #${order.order_number}` : ''}`)
    setCart({}); setNote(''); setSending(false); setShowCart(false)
  }

  return <div className="app">
    <header className="hero">
      <div className="topline">
        <div className="brand"><span className="brand-mark"><Fish size={20}/></span><span>SALMO</span></div>
        <span className="table-pill">{table ? `โต๊ะ ${table.table_number}` : 'SMART RESTAURANT'}</span>
      </div>
      <div className="hero-copy">
        <p className="eyebrow">FRESH • PREMIUM • JAPANESE</p>
        <h1>ความสดที่คุณ<br/><em>เลือกได้ทุกคำ</em></h1>
        <p>เลือกเมนูโปรด แล้วสั่งได้เลย</p>
      </div>
      <div className="hero-image">
        <img src={heroPhoto} alt="SALMO Fresh Salmon" />
      </div>
      <div className="wave"></div>
    </header>

    <main>
      <div className="section-head">
        <div><span className="eyebrow" style={{color:'#8a7546'}}>OUR MENU</span><h2>เมนูอาหาร</h2></div>
        <div className="search"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="ค้นหาเมนู"/></div>
      </div>
      <div className="categories">
        <button className={active==='all'?'active':''} onClick={()=>setActive('all')}>ทั้งหมด</button>
        {categories.map(c=><button key={c.id} className={active===c.id?'active':''} onClick={()=>setActive(c.id)}>{categoryIcons[c.name] || '🍜'} {c.name}</button>)}
      </div>
      {error && <div className="notice">{error}</div>}
      {loading ? <div className="loading">กำลังโหลดเมนู...</div> : <div className="menu-grid">
        {visible.map(item=><article className="food-card" key={item.id}>
          <div className="food-image"><img src={item.image_url || fallbackPhoto} alt={item.name} loading="lazy"/>{item.is_recommended && <span className="recommend">แนะนำ</span>}</div>
          <div className="food-info"><h3>{item.name}</h3><p>{item.description || 'รสชาติอร่อย สดใหม่ พร้อมเสิร์ฟ'}</p><div className="food-bottom"><strong>฿{money(item.price)}</strong><button className="add" onClick={()=>change(item,1)}><Plus size={15}/> เพิ่ม</button></div></div>
          {cart[item.id] && <div className="quantity"><button onClick={()=>change(item,-1)}><Minus size={12}/></button><b>{cart[item.id].qty}</b><button onClick={()=>change(item,1)}><Plus size={12}/></button></div>}
        </article>)}
        {!visible.length && <div className="empty">ไม่พบเมนูที่ค้นหา</div>}
      </div>}
    </main>

    <footer><span>SALMO</span><small>FRESHNESS IN EVERY BITE</small></footer>

    {count>0 && <button className="cart-float" onClick={()=>setShowCart(true)}><span><ShoppingBag size={18}/> ตะกร้าของฉัน · {count} รายการ</span><b>฿{money(total)}</b></button>}

    {showCart && <div className="overlay" onClick={()=>setShowCart(false)}><div className="cart-panel" onClick={e=>e.stopPropagation()}>
      <div className="cart-head"><h2>รายการที่เลือก</h2><button onClick={()=>setShowCart(false)}><X/></button></div>
      {Object.values(cart).map(({item,qty})=><div className="cart-line" key={item.id}><div><b>{item.name}</b><small>฿{money(item.price)} × {qty}</small></div><div className="stepper"><button onClick={()=>change(item,-1)}><Minus size={14}/></button>{qty}<button onClick={()=>change(item,1)}><Plus size={14}/></button></div></div>)}
      <textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="หมายเหตุเพิ่มเติม (ถ้ามี)"/>
      {!table && <p className="notice">กรุณาเข้าผ่าน QR Code ประจำโต๊ะก่อนส่งออเดอร์</p>}
      <div className="total-line"><span>ยอดรวม</span><b>฿{money(total)}</b></div>
      <button className="submit" disabled={!table || sending} onClick={submit}>{sending?'กำลังส่ง...':'ยืนยันสั่งอาหาร'}</button>
    </div></div>}

    {success && <div className="success" onClick={()=>setSuccess('')}><CheckCircle2/> {success} <button onClick={()=>setSuccess('')}><X size={16}/></button></div>}
  </div>
}

createRoot(document.getElementById('root')).render(<App />)
